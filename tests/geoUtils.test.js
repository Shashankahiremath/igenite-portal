import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateDetectedLocation,
  getAccurateBrowserPosition,
  resolveLocationQuery
} from '../src/utils/geoUtils.js';

test('evaluateDetectedLocation preserves Belagavi when coarse ISP/IP location resolves to Bengaluru', () => {
  const ipResult = evaluateDetectedLocation({
    detectedLat: 12.9716,
    detectedLng: 77.5946,
    accuracy: 25000,
    isIpFallback: true,
    currentDistrictId: 'belagavi'
  });
  assert.equal(ipResult.action, 'preserve_current');
  assert.equal(ipResult.isCoarseFix, true);
  assert.equal(ipResult.reason, 'isp_bengaluru_gateway');

  const coarseNetworkResult = evaluateDetectedLocation({
    detectedLat: 12.9786,
    detectedLng: 77.3640,
    accuracy: 5000,
    isIpFallback: false,
    currentDistrictId: 'belagavi'
  });
  assert.equal(coarseNetworkResult.action, 'preserve_current');
  assert.equal(coarseNetworkResult.isCoarseFix, true);
  assert.equal(coarseNetworkResult.closestDetected?.id, 'bengaluru');
});

test('evaluateDetectedLocation applies true high-accuracy GPS for both Belagavi and Bengaluru', () => {
  const blrTrueGps = evaluateDetectedLocation({
    detectedLat: 12.9716,
    detectedLng: 77.5946,
    accuracy: 35,
    isIpFallback: false,
    currentDistrictId: 'belagavi'
  });
  assert.equal(blrTrueGps.action, 'apply');
  assert.equal(blrTrueGps.isCoarseFix, false);
  assert.equal(blrTrueGps.closestDetected?.id, 'bengaluru');

  const bgmTrueGps = evaluateDetectedLocation({
    detectedLat: 15.8497,
    detectedLng: 74.4977,
    accuracy: 25,
    isIpFallback: false,
    currentDistrictId: 'bengaluru'
  });
  assert.equal(bgmTrueGps.action, 'apply');
  assert.equal(bgmTrueGps.isCoarseFix, false);
  assert.equal(bgmTrueGps.closestDetected?.id, 'belagavi');
});

test('resolveLocationQuery maps Belagavi / Beglavi / pincode inputs accurately', () => {
  const typoMatch = resolveLocationQuery('i am in beglavi');
  assert.equal(typoMatch?.matchedPreset?.id, 'belagavi');
  assert.equal(typoMatch?.lat, 15.8497);
  assert.equal(typoMatch?.lng, 74.4977);

  const pincodeMatch = resolveLocationQuery('590001');
  assert.equal(pincodeMatch?.matchedPreset?.id, 'belagavi');
});

test('getAccurateBrowserPosition requests high accuracy with zero cache and refines coarse initial fix', async () => {
  const originalNavigator = globalThis.navigator;
  let capturedOptions = null;

  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: {
      geolocation: {
        getCurrentPosition(success, _error, options) {
          capturedOptions = options;
          success({ coords: { latitude: 12.9716, longitude: 77.5946, accuracy: 25000 } });
        },
        watchPosition(success) {
          setTimeout(() => {
            success({ coords: { latitude: 15.8497, longitude: 74.4977, accuracy: 30 } });
          }, 10);
          return 42;
        },
        clearWatch() {}
      }
    }
  });

  try {
    const fix = await getAccurateBrowserPosition({ timeoutMs: 5000, refineWindowMs: 500 });
    assert.equal(capturedOptions?.enableHighAccuracy, true);
    assert.equal(capturedOptions?.maximumAge, 0);
    assert.equal(fix.lat, 15.8497);
    assert.equal(fix.lng, 74.4977);
    assert.equal(fix.accuracy, 30);
    assert.equal(fix.isCoarse, false);
  } finally {
    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      value: originalNavigator
    });
  }
});
