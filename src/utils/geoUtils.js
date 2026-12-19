// Geolocation & Distance Calculation Utility for Nearest Banks and Qualification-Based Loans
import { getAllBankBranches } from '../data/banksData.js';

/**
 * Calculates Haversine distance in kilometers between two geographic coordinates.
 */
export function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
  if (lat1 === null || lon1 === null || lat2 === null || lon2 === null) return null;

  const toRad = (value) => (value * Math.PI) / 180;
  const R = 6371; // Earth radius in kilometers

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return Math.round(distance * 10) / 10; // Round to 1 decimal place (e.g. 2.4 km)
}

/**
 * Preset District Reference Centers for Indian Cities & Districts
 * Allows users without GPS permissions to still calculate accurate distances.
 */
export const DISTRICT_PRESETS = [
  // Delhi NCR
  { id: 'delhi', name: 'New Delhi / Central Delhi', state: 'Delhi (UT)', lat: 28.6139, lng: 77.2090, aliases: ['delhi', 'new delhi', 'ncr', 'central delhi'] },
  { id: 'noida', name: 'Noida / Greater Noida', state: 'Uttar Pradesh', lat: 28.5355, lng: 77.3910, aliases: ['noida', 'greater noida'] },
  { id: 'gurugram', name: 'Gurugram (Gurgaon)', state: 'Haryana', lat: 28.4595, lng: 77.0266, aliases: ['gurgaon', 'gurugram'] },
  { id: 'faridabad', name: 'Faridabad', state: 'Haryana', lat: 28.4089, lng: 77.3178, aliases: ['faridabad'] },
  { id: 'ghaziabad', name: 'Ghaziabad', state: 'Uttar Pradesh', lat: 28.6692, lng: 77.4538, aliases: ['ghaziabad'] },

  // Uttar Pradesh
  { id: 'lucknow', name: 'Lucknow', state: 'Uttar Pradesh', lat: 26.8467, lng: 80.9462, aliases: ['lucknow'] },
  { id: 'kanpur', name: 'Kanpur', state: 'Uttar Pradesh', lat: 26.4499, lng: 80.3319, aliases: ['kanpur'] },
  { id: 'varanasi', name: 'Varanasi (Kashi)', state: 'Uttar Pradesh', lat: 25.3176, lng: 82.9739, aliases: ['varanasi', 'banaras', 'kashi'] },
  { id: 'prayagraj', name: 'Prayagraj (Allahabad)', state: 'Uttar Pradesh', lat: 25.4358, lng: 81.8463, aliases: ['prayagraj', 'allahabad'] },
  { id: 'agra', name: 'Agra', state: 'Uttar Pradesh', lat: 27.1767, lng: 78.0081, aliases: ['agra'] },
  { id: 'meerut', name: 'Meerut', state: 'Uttar Pradesh', lat: 28.9845, lng: 77.7064, aliases: ['meerut'] },
  { id: 'bareilly', name: 'Bareilly', state: 'Uttar Pradesh', lat: 28.3670, lng: 79.4300, aliases: ['bareilly'] },
  { id: 'gorakhpur', name: 'Gorakhpur', state: 'Uttar Pradesh', lat: 26.7606, lng: 83.3732, aliases: ['gorakhpur'] },
  { id: 'ayodhya', name: 'Ayodhya / Faizabad', state: 'Uttar Pradesh', lat: 26.7730, lng: 82.1460, aliases: ['ayodhya', 'faizabad'] },
  { id: 'aligarh', name: 'Aligarh', state: 'Uttar Pradesh', lat: 27.8974, lng: 78.0880, aliases: ['aligarh'] },
  { id: 'moradabad', name: 'Moradabad', state: 'Uttar Pradesh', lat: 28.8353, lng: 78.7747, aliases: ['moradabad'] },
  { id: 'jhansi', name: 'Jhansi', state: 'Uttar Pradesh', lat: 25.4484, lng: 78.5685, aliases: ['jhansi'] },
  { id: 'mathura', name: 'Mathura', state: 'Uttar Pradesh', lat: 27.4924, lng: 77.6737, aliases: ['mathura'] },

  // Maharashtra
  { id: 'mumbai', name: 'Mumbai / Suburban', state: 'Maharashtra', lat: 18.9220, lng: 72.8347, aliases: ['mumbai', 'bombay', 'navi mumbai', 'thane'] },
  { id: 'pune', name: 'Pune', state: 'Maharashtra', lat: 18.5204, lng: 73.8567, aliases: ['pune', 'poona'] },
  { id: 'nagpur', name: 'Nagpur', state: 'Maharashtra', lat: 21.1458, lng: 79.0882, aliases: ['nagpur'] },
  { id: 'nashik', name: 'Nashik', state: 'Maharashtra', lat: 19.9975, lng: 73.7898, aliases: ['nashik', 'nasik'] },
  { id: 'aurangabad', name: 'Chhatrapati Sambhajinagar (Aurangabad)', state: 'Maharashtra', lat: 19.8762, lng: 75.3433, aliases: ['aurangabad', 'sambhajinagar'] },

  // Karnataka
  { 
    id: 'belagavi', 
    name: 'Belagavi (Belgaum)', 
    state: 'Karnataka', 
    lat: 15.8497, 
    lng: 74.4977, 
    aliases: ['belagavi', 'belgaum', 'beglavi', 'belgav', 'belgavi', 'belgaun', 'belgam', '590001', '590002', '590003', '590006', '590008', '590010', '590016', 'karnataka north', 'suvarna soudha'] 
  },
  { id: 'bengaluru', name: 'Bengaluru / Urban', state: 'Karnataka', lat: 12.9716, lng: 77.5946, aliases: ['bengaluru', 'bangalore', 'banglore', 'blr'] },
  { id: 'dharwad', name: 'Dharwad / Hubballi', state: 'Karnataka', lat: 15.4589, lng: 75.0078, aliases: ['hubli', 'hubballi', 'dharwad', 'hubli-dharwad'] },
  { id: 'mysuru', name: 'Mysuru (Mysore)', state: 'Karnataka', lat: 12.2958, lng: 76.6394, aliases: ['mysore', 'mysuru'] },
  { id: 'mangaluru', name: 'Mangaluru (Mangalore)', state: 'Karnataka', lat: 12.9141, lng: 74.8560, aliases: ['mangaluru', 'mangalore'] },
  { id: 'kalaburagi', name: 'Kalaburagi (Gulbarga)', state: 'Karnataka', lat: 17.3297, lng: 76.8343, aliases: ['kalaburagi', 'gulbarga'] },
  { id: 'ballari', name: 'Ballari (Bellary)', state: 'Karnataka', lat: 15.1394, lng: 76.9214, aliases: ['ballari', 'bellary'] },
  { id: 'vijayapura', name: 'Vijayapura (Bijapur)', state: 'Karnataka', lat: 16.8302, lng: 75.7100, aliases: ['vijayapura', 'bijapur'] },
  { id: 'shivamogga', name: 'Shivamogga (Shimoga)', state: 'Karnataka', lat: 13.9299, lng: 75.5681, aliases: ['shivamogga', 'shimoga'] },
  { id: 'udupi', name: 'Udupi / Manipal', state: 'Karnataka', lat: 13.3409, lng: 74.7421, aliases: ['udupi', 'manipal'] },
  { id: 'davanagere', name: 'Davanagere', state: 'Karnataka', lat: 14.4644, lng: 75.9218, aliases: ['davanagere', 'davangere'] },

  // Tamil Nadu
  { id: 'chennai', name: 'Chennai', state: 'Tamil Nadu', lat: 13.0827, lng: 80.2707, aliases: ['chennai', 'madras'] },
  { id: 'coimbatore', name: 'Coimbatore', state: 'Tamil Nadu', lat: 11.0168, lng: 76.9558, aliases: ['coimbatore'] },
  { id: 'madurai', name: 'Madurai', state: 'Tamil Nadu', lat: 9.9252, lng: 78.1198, aliases: ['madurai'] },
  { id: 'trichy', name: 'Tiruchirappalli (Trichy)', state: 'Tamil Nadu', lat: 10.7905, lng: 78.7047, aliases: ['trichy', 'tiruchirappalli'] },

  // Telangana & Andhra Pradesh
  { id: 'hyderabad', name: 'Hyderabad', state: 'Telangana', lat: 17.3850, lng: 78.4867, aliases: ['hyderabad', 'secunderabad'] },
  { id: 'visakhapatnam', name: 'Visakhapatnam (Vizag)', state: 'Andhra Pradesh', lat: 17.6868, lng: 83.2185, aliases: ['visakhapatnam', 'vizag'] },
  { id: 'vijayawada', name: 'Vijayawada', state: 'Andhra Pradesh', lat: 16.5062, lng: 80.6480, aliases: ['vijayawada'] },
  { id: 'guntur', name: 'Guntur', state: 'Andhra Pradesh', lat: 16.3067, lng: 80.4365, aliases: ['guntur'] },

  // West Bengal
  { id: 'kolkata', name: 'Kolkata', state: 'West Bengal', lat: 22.5726, lng: 88.3639, aliases: ['kolkata', 'calcutta'] },
  { id: 'howrah', name: 'Howrah', state: 'West Bengal', lat: 22.5958, lng: 88.2636, aliases: ['howrah'] },
  { id: 'siliguri', name: 'Siliguri', state: 'West Bengal', lat: 26.7271, lng: 88.3953, aliases: ['siliguri'] },

  // Gujarat
  { id: 'ahmedabad', name: 'Ahmedabad', state: 'Gujarat', lat: 23.0225, lng: 72.5714, aliases: ['ahmedabad', 'amdavad'] },
  { id: 'surat', name: 'Surat', state: 'Gujarat', lat: 21.1702, lng: 72.8311, aliases: ['surat'] },
  { id: 'vadodara', name: 'Vadodara (Baroda)', state: 'Gujarat', lat: 22.3072, lng: 73.1812, aliases: ['vadodara', 'baroda'] },
  { id: 'rajkot', name: 'Rajkot', state: 'Gujarat', lat: 22.3039, lng: 70.8022, aliases: ['rajkot'] },

  // Rajasthan
  { id: 'jaipur', name: 'Jaipur', state: 'Rajasthan', lat: 26.9124, lng: 75.7873, aliases: ['jaipur'] },
  { id: 'jodhpur', name: 'Jodhpur', state: 'Rajasthan', lat: 26.2389, lng: 73.0243, aliases: ['jodhpur'] },
  { id: 'udaipur', name: 'Udaipur', state: 'Rajasthan', lat: 24.5854, lng: 73.7125, aliases: ['udaipur'] },
  { id: 'kota', name: 'Kota', state: 'Rajasthan', lat: 25.2138, lng: 75.8648, aliases: ['kota'] },

  // Madhya Pradesh
  { id: 'bhopal', name: 'Bhopal', state: 'Madhya Pradesh', lat: 23.2599, lng: 77.4126, aliases: ['bhopal'] },
  { id: 'indore', name: 'Indore', state: 'Madhya Pradesh', lat: 22.7196, lng: 75.8577, aliases: ['indore'] },
  { id: 'gwalior', name: 'Gwalior', state: 'Madhya Pradesh', lat: 26.2183, lng: 78.1828, aliases: ['gwalior'] },
  { id: 'jabalpur', name: 'Jabalpur', state: 'Madhya Pradesh', lat: 23.1815, lng: 79.9864, aliases: ['jabalpur'] },

  // Bihar & Jharkhand
  { id: 'patna', name: 'Patna', state: 'Bihar', lat: 25.6120, lng: 85.1415, aliases: ['patna'] },
  { id: 'gaya', name: 'Gaya', state: 'Bihar', lat: 24.7955, lng: 85.0002, aliases: ['gaya'] },
  { id: 'ranchi', name: 'Ranchi', state: 'Jharkhand', lat: 23.3441, lng: 85.3096, aliases: ['ranchi'] },
  { id: 'jamshedpur', name: 'Jamshedpur', state: 'Jharkhand', lat: 22.8046, lng: 86.2029, aliases: ['jamshedpur', 'tatanagar'] },

  // Punjab, Haryana & Chandigarh
  { id: 'chandigarh', name: 'Chandigarh (Capital)', state: 'Punjab / Haryana', lat: 30.7333, lng: 76.7794, aliases: ['chandigarh', 'mohali', 'panchkula'] },
  { id: 'ludhiana', name: 'Ludhiana', state: 'Punjab', lat: 30.9010, lng: 75.8573, aliases: ['ludhiana'] },
  { id: 'amritsar', name: 'Amritsar', state: 'Punjab', lat: 31.6340, lng: 74.8723, aliases: ['amritsar'] },

  // Kerala
  { id: 'kochi', name: 'Ernakulam / Kochi', state: 'Kerala', lat: 9.9312, lng: 76.2673, aliases: ['kochi', 'cochin', 'ernakulam'] },
  { id: 'thiruvananthapuram', name: 'Thiruvananthapuram', state: 'Kerala', lat: 8.5241, lng: 76.9366, aliases: ['thiruvananthapuram', 'trivandrum'] },
  { id: 'kozhikode', name: 'Kozhikode (Calicut)', state: 'Kerala', lat: 11.2588, lng: 75.7804, aliases: ['kozhikode', 'calicut'] },

  // Odisha & Chhattisgarh
  { id: 'bhubaneswar', name: 'Bhubaneswar', state: 'Odisha', lat: 20.2961, lng: 85.8245, aliases: ['bhubaneswar'] },
  { id: 'cuttack', name: 'Cuttack', state: 'Odisha', lat: 20.4625, lng: 85.8828, aliases: ['cuttack'] },
  { id: 'raipur', name: 'Raipur', state: 'Chhattisgarh', lat: 21.2514, lng: 81.6296, aliases: ['raipur'] },

  // North East & Hill States
  { id: 'guwahati', name: 'Guwahati', state: 'Assam', lat: 26.1445, lng: 91.7362, aliases: ['guwahati', 'gauhati', 'dispur'] },
  { id: 'shillong', name: 'Shillong', state: 'Meghalaya', lat: 25.5788, lng: 91.8933, aliases: ['shillong'] },
  { id: 'dehradun', name: 'Dehradun', state: 'Uttarakhand', lat: 30.3165, lng: 78.0322, aliases: ['dehradun'] },
  { id: 'shimla', name: 'Shimla', state: 'Himachal Pradesh', lat: 31.1048, lng: 77.1734, aliases: ['shimla'] },
  { id: 'srinagar', name: 'Srinagar', state: 'Jammu & Kashmir', lat: 34.0837, lng: 74.7973, aliases: ['srinagar'] },
  { id: 'jammu', name: 'Jammu', state: 'Jammu & Kashmir', lat: 32.7266, lng: 74.8570, aliases: ['jammu'] },
  { id: 'goa', name: 'Panaji / Goa', state: 'Goa', lat: 15.4909, lng: 73.8278, aliases: ['goa', 'panaji'] }
];

/**
 * Resolves free-form typed location text (city, district, pincode, or "use current location")
 * into geographic coordinates or triggers GPS.
 */
export function resolveLocationQuery(query) {
  if (!query || typeof query !== 'string') return null;
  const q = query.toLowerCase().trim();

  // 1. If user typed "current location" or "use current location" or "gps"
  if (q.includes('current') || q.includes('gps') || q.includes('my location') || q.includes('here') || q.includes('near me') || q.includes('auto')) {
    return { isCurrentLocationRequest: true, label: 'Current GPS Location' };
  }

  // Normalize common natural language prefixes e.g. "i am in beglavi", "near belagavi", "in belgaum"
  const cleaned = q
    .replace(/^(i\s+am\s+in|i\s+live\s+in|im\s+in|i\s+stay\s+in|in|near|at|around)\s+/i, '')
    .trim();
  const searchTerms = [q, cleaned].filter(Boolean);

  // 2. Check preset cities / districts with alias support
  for (const preset of DISTRICT_PRESETS) {
    for (const term of searchTerms) {
      const matchesName = preset.name.toLowerCase().includes(term) || term.includes(preset.id) || preset.state.toLowerCase().includes(term);
      const matchesAlias = preset.aliases && preset.aliases.some(a => term.includes(a) || a.includes(term));
      if (matchesName || matchesAlias) {
        return {
          isCurrentLocationRequest: false,
          name: preset.name,
          state: preset.state,
          lat: preset.lat,
          lng: preset.lng,
          matchedPreset: preset
        };
      }
    }
  }

  // 3. Check bank branch addresses, districts, and pincodes
  const allBranches = getAllBankBranches();
  for (const br of allBranches) {
    for (const term of searchTerms) {
      if (
        br.district.toLowerCase().includes(term) || 
        br.address.toLowerCase().includes(term) || 
        br.branchName.toLowerCase().includes(term) || 
        (br.pincode && br.pincode.includes(term))
      ) {
        return {
          isCurrentLocationRequest: false,
          name: `${br.district}, ${br.state}`,
          state: br.state,
          lat: br.lat,
          lng: br.lng,
          matchedBranch: br
        };
      }
    }
  }

  return null;
}

/**
 * Finds the closest district preset from geographic coordinates
 */
export function getClosestDistrictPreset(lat, lng) {
  if (lat === null || lng === null || isNaN(lat) || isNaN(lng)) return null;
  let closest = null;
  let minDistance = Infinity;

  for (const preset of DISTRICT_PRESETS) {
    const dist = calculateHaversineDistance(lat, lng, preset.lat, preset.lng);
    if (dist !== null && dist < minDistance) {
      minDistance = dist;
      closest = { ...preset, distanceKm: dist };
    }
  }

  return closest;
}

/**
 * Reverse geocodes coordinates to a human-readable city, district & state name
 */
export async function reverseGeocodeCoords(lat, lng) {
  const closestPreset = getClosestDistrictPreset(lat, lng);

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=14&addressdetails=1`,
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data && data.address) {
        const addr = data.address;
        const city = addr.city || addr.town || addr.village || addr.suburb || addr.municipality || addr.county || addr.state_district;
        const state = addr.state || (closestPreset ? closestPreset.state : '');
        const pincode = addr.postcode || '';

        const nameLabel = city ? (state ? `${city}, ${state}` : city) : (closestPreset ? `${closestPreset.name}, ${closestPreset.state}` : `Location (${lat.toFixed(2)}°, ${lng.toFixed(2)}°)`);

        return {
          city: city || (closestPreset ? closestPreset.name : ''),
          district: addr.state_district || (closestPreset ? closestPreset.name : ''),
          state,
          pincode,
          label: nameLabel,
          closestPreset
        };
      }
    }
  } catch (err) {
    console.warn('Reverse geocoding fetch error, using closest preset:', err);
  }

  if (closestPreset) {
    return {
      city: closestPreset.name,
      district: closestPreset.name,
      state: closestPreset.state,
      pincode: '',
      label: `${closestPreset.name}, ${closestPreset.state}`,
      closestPreset
    };
  }

  return {
    city: 'Current Location',
    district: '',
    state: '',
    pincode: '',
    label: `GPS Location (${lat.toFixed(3)}°N, ${lng.toFixed(3)}°E)`,
    closestPreset: null
  };
}

const NON_BENGALURU_KARNATAKA_IDS = new Set([
  'belagavi',
  'dharwad',
  'mysuru',
  'mangaluru',
  'kalaburagi',
  'ballari',
  'vijayapura',
  'shivamogga',
  'udupi',
  'davanagere'
]);

const COARSE_ACCURACY_THRESHOLD_METERS = 2500;

/**
 * Evaluates whether a detected GPS/IP coordinate is high precision or a coarse
 * ISP gateway guess (e.g. Karnataka broadband routing Belagavi via Bengaluru).
 */
export function evaluateDetectedLocation({
  detectedLat,
  detectedLng,
  accuracy = 0,
  isIpFallback = false,
  currentDistrictId = ''
}) {
  const closestDetected = getClosestDistrictPreset(detectedLat, detectedLng);
  const numericAccuracy = typeof accuracy === 'number' && !Number.isNaN(accuracy) ? accuracy : 25000;
  const isCoarseFix = Boolean(isIpFallback || numericAccuracy >= COARSE_ACCURACY_THRESHOLD_METERS);
  const accuracyKm = Math.max(1, Math.round((numericAccuracy || 25000) / 1000));

  if (
    isCoarseFix &&
    closestDetected?.id === 'bengaluru' &&
    NON_BENGALURU_KARNATAKA_IDS.has(currentDistrictId)
  ) {
    return {
      action: 'preserve_current',
      isCoarseFix: true,
      closestDetected,
      accuracyKm,
      reason: 'isp_bengaluru_gateway'
    };
  }

  return {
    action: 'apply',
    isCoarseFix,
    closestDetected,
    accuracyKm,
    reason: isCoarseFix ? 'coarse_network' : 'high_accuracy_gps'
  };
}

/**
 * Requests a fresh high-accuracy browser geolocation fix and briefly refines coarse
 * initial fixes (where OS returns ISP-level coordinates before Wi-Fi/GPS locks).
 */
export function getAccurateBrowserPosition({ timeoutMs = 8000, refineWindowMs = 2500 } = {}) {
  return new Promise((resolve, reject) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      reject(new Error('Geolocation API unavailable'));
      return;
    }

    const extractFix = (position) => {
      const acc = typeof position.coords.accuracy === 'number' ? position.coords.accuracy : 25000;
      return {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        accuracy: acc,
        isCoarse: acc >= COARSE_ACCURACY_THRESHOLD_METERS
      };
    };

    const refineCoarseFix = (initialPos) => {
      let bestPos = initialPos;
      if (
        (bestPos.coords.accuracy ?? Infinity) < COARSE_ACCURACY_THRESHOLD_METERS ||
        typeof navigator.geolocation.watchPosition !== 'function'
      ) {
        resolve(extractFix(bestPos));
        return;
      }

      let settled = false;
      let watchId = null;
      const finish = () => {
        if (settled) return;
        settled = true;
        if (watchId !== null) {
          try {
            navigator.geolocation.clearWatch(watchId);
          } catch {}
        }
        resolve(extractFix(bestPos));
      };

      const timer = setTimeout(finish, refineWindowMs);
      watchId = navigator.geolocation.watchPosition(
        (pos) => {
          const bestAcc = bestPos.coords.accuracy ?? Infinity;
          const nextAcc = pos.coords.accuracy ?? Infinity;
          if (nextAcc < bestAcc) {
            bestPos = pos;
          }
          if (nextAcc <= 1500) {
            clearTimeout(timer);
            finish();
          }
        },
        () => {
          clearTimeout(timer);
          finish();
        },
        { enableHighAccuracy: true, maximumAge: 0, timeout: refineWindowMs }
      );
    };

    navigator.geolocation.getCurrentPosition(
      refineCoarseFix,
      (err) => {
        // Retry once with coarse network settings only when high-accuracy times out or is unavailable
        if (err && err.code !== 1) {
          navigator.geolocation.getCurrentPosition(
            (pos) => resolve(extractFix(pos)),
            reject,
            { enableHighAccuracy: false, maximumAge: 60000, timeout: 4000 }
          );
          return;
        }
        reject(err);
      },
      { enableHighAccuracy: true, maximumAge: 0, timeout: timeoutMs }
    );
  });
}

/**
 * Fetch automatic IP-based location fallback
 * Works seamlessly in browsers without GPS hardware or when permissions are blocked!
 */
export async function fetchIpLocation() {
  const providers = [
    {
      name: 'geojs',
      url: 'https://get.geojs.io/v1/ip/geo.json',
      parse: (data) => ({
        lat: parseFloat(data?.latitude),
        lng: parseFloat(data?.longitude),
        city: data?.city,
        region: data?.region
      })
    },
    {
      name: 'ipwhois',
      url: 'https://ipwho.is/',
      parse: (data) => (data?.success === false ? null : {
        lat: parseFloat(data?.latitude),
        lng: parseFloat(data?.longitude),
        city: data?.city,
        region: data?.region
      })
    },
    {
      name: 'ipapi',
      url: 'https://ipapi.co/json/',
      parse: (data) => ({
        lat: parseFloat(data?.latitude),
        lng: parseFloat(data?.longitude),
        city: data?.city,
        region: data?.region
      })
    }
  ];

  for (const provider of providers) {
    try {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timeoutId = controller ? setTimeout(() => controller.abort(), 3500) : null;
      const res = await fetch(provider.url, controller ? { signal: controller.signal } : undefined);
      if (timeoutId) clearTimeout(timeoutId);
      if (!res.ok) continue;

      const parsed = provider.parse(await res.json());
      if (parsed && !isNaN(parsed.lat) && !isNaN(parsed.lng)) {
        return {
          lat: parsed.lat,
          lng: parsed.lng,
          city: parsed.city || 'Detected Location',
          region: parsed.region || 'India',
          label: `${parsed.city || 'Auto-Detected Area'}, ${parsed.region || 'India'}`,
          isIpFallback: true,
          accuracyMeters: 25000
        };
      }
    } catch (err) {
      console.warn(`${provider.name} IP location fallback error:`, err);
    }
  }

  return null;
}

/**
 * Finds and sorts all bank branches nearest to the user's location,
 * matching specific loan schemes according to qualification.
 */
export function findNearestBranches({
  userLat,
  userLng,
  qualificationId = 'class_12',
  bankType = 'all',
  maxDistanceKm: _maxDistanceKm = 5000 // default wide search to display all with accurate distance
}) {
  const allBranches = getAllBankBranches();

  const results = allBranches.map((branch) => {
    let distance = null;
    if (userLat !== null && userLng !== null) {
      distance = calculateHaversineDistance(userLat, userLng, branch.lat, branch.lng);
    }

    // Match loan product for this bank that best fits the user's qualification
    let recommendedLoan = null;
    if (branch.loanSchemes && branch.loanSchemes.length > 0) {
      // 1. Look for explicit qualification match
      recommendedLoan = branch.loanSchemes.find((l) =>
        l.forQualifications && l.forQualifications.includes(qualificationId)
      );
      // 2. Fallback to first available loan scheme
      if (!recommendedLoan) {
        recommendedLoan = branch.loanSchemes[0];
      }
    }

    return {
      ...branch,
      distanceKm: distance,
      recommendedLoan
    };
  });

  // Filter by bank type if specified
  const filtered = results.filter((item) => {
    if (bankType !== 'all' && item.bankType !== bankType) {
      return false;
    }
    return true;
  });

  // Sort by nearest distance first
  filtered.sort((a, b) => {
    if (a.distanceKm === null && b.distanceKm === null) return 0;
    if (a.distanceKm === null) return 1;
    if (b.distanceKm === null) return -1;
    return a.distanceKm - b.distanceKm;
  });

  return filtered;
}

/**
 * Standard EMI Calculator
 * P: Principal loan amount
 * annualRate: Annual interest rate in percent (e.g. 8.15)
 * tenureYears: Repayment tenure in years (e.g. 10)
 */
export function calculateEmi(principal, annualRate, tenureYears) {
  if (!principal || principal <= 0) return 0;
  const r = annualRate / 12 / 100;
  const n = tenureYears * 12;

  const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  return Math.round(emi);
}

/**
 * Calculates Central Sector Interest Subsidy (CSIS) Benefit:
 * Full simple interest during course duration (e.g. 4 years) + 1 year moratorium is paid by MoE.
 */
export function calculateCsisSubsidy(principal, annualRate, courseDurationYears = 4) {
  if (!principal || principal <= 0) return 0;
  const moratoriumYears = courseDurationYears + 1; // Course + 1 yr
  // Simple interest waived
  const subsidyAmount = Math.round(principal * (annualRate / 100) * moratoriumYears);
  return subsidyAmount;
}
