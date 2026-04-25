/**
 * Parkly DZ - Map Integration
 * تكامل الخريطة (Google Maps / OpenStreetMap)
 */

const MapManager = (function() {
    'use strict';

    // ============================================
    // Configuration / التكوين
    // ============================================
    
    // ⚠️ IMPORTANT: Replace with your Google Maps API Key
    // ⚠️ مهم: استبدل بمفتاح Google Maps API الخاص بك
    const GOOGLE_MAPS_API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY';
    
    // Oran, Algeria coordinates
    const DEFAULT_CENTER = { lat: 35.6918, lng: -0.6417 };
    const DEFAULT_ZOOM = 13;

    // ============================================
    // Private Variables / المتغيرات الخاصة
    // ============================================
    
    let map = null;
    let markers = [];
    let isGoogleMapsLoaded = false;
    let onMarkerClick = null;

    // ============================================
    // Parking Data / بيانات المواقف
    // ============================================
    
    const parkingsData = [
        {
            id: 'parking-1',
            name: 'موقف وسط المدينة',
            address: 'شارع جمال عبد الناصر، وهران',
            position: { lat: 35.6918, lng: -0.6417 },
            capacity: 120,
            pricePerHour: 50,
            pricePerDay: 400,
            features: ['wifi', 'cctv', 'carwash']
        },
        {
            id: 'parking-2',
            name: 'موقف حي السلام',
            address: 'حي السلام، وهران',
            position: { lat: 35.6980, lng: -0.6350 },
            capacity: 80,
            pricePerHour: 40,
            pricePerDay: 300,
            features: ['wifi', 'cctv']
        },
        {
            id: 'parking-3',
            name: 'موقف جامعة وهران',
            address: 'حرم جامعة وهران الجديد',
            position: { lat: 35.7050, lng: -0.6280 },
            capacity: 200,
            pricePerHour: 30,
            pricePerDay: 200,
            features: ['cctv', 'carwash']
        },
        {
            id: 'parking-4',
            name: 'موقف الميناء',
            address: 'ميناء وهران، المنطقة الصناعية',
            position: { lat: 35.6850, lng: -0.6550 },
            capacity: 150,
            pricePerHour: 60,
            pricePerDay: 500,
            features: ['wifi', 'cctv', 'security']
        },
        {
            id: 'parking-5',
            name: 'موقف السعيدية',
            address: 'حي السعيدية، وهران',
            position: { lat: 35.6800, lng: -0.6300 },
            capacity: 60,
            pricePerHour: 35,
            pricePerDay: 250,
            features: ['cctv']
        }
    ];

    // ============================================
    // Public API / الواجهة العامة
    // ============================================

    /**
     * تهيئة الخريطة
     * @param {HTMLElement} container - عنصر الحاوية
     * @param {Function} markerClickCallback - دالة النقر على Marker
     */
    function init(container, markerClickCallback) {
        onMarkerClick = markerClickCallback;
        
        // Try to load Google Maps, fallback to custom map
        if (typeof google !== 'undefined' && google.maps) {
            initGoogleMaps(container);
        } else {
            initFallbackMap(container);
        }
    }

    /**
     * تهيئة Google Maps
     */
    function initGoogleMaps(container) {
        if (!container) return;

        const mapOptions = {
            center: DEFAULT_CENTER,
            zoom: DEFAULT_ZOOM,
            styles: getDarkMapStyles(),
            disableDefaultUI: true,
            zoomControl: true,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: false
        };

        map = new google.maps.Map(container, mapOptions);
        isGoogleMapsLoaded = true;

        // إضافة markers
        addGoogleMapsMarkers();
        
        console.log('🗺️ Google Maps initialized');
    }

    /**
     * أنماط الخريطة الداكنة
     */
    function getDarkMapStyles() {
        return [
            { elementType: 'geometry', stylers: [{ color: '#1d2c4d' }] },
            { elementType: 'labels.text.fill', stylers: [{ color: '#8ec3b9' }] },
            { elementType: 'labels.text.stroke', stylers: [{ color: '#1a3646' }] },
            { featureType: 'administrative.country', elementType: 'geometry.stroke', stylers: [{ color: '#4b6878' }] },
            { featureType: 'administrative.land_parcel', elementType: 'labels.text.fill', stylers: [{ color: '#64779e' }] },
            { featureType: 'administrative.province', elementType: 'geometry.stroke', stylers: [{ color: '#4b6878' }] },
            { featureType: 'landscape.man_made', elementType: 'geometry.stroke', stylers: [{ color: '#334e87' }] },
            { featureType: 'landscape.natural', elementType: 'geometry', stylers: [{ color: '#023e58' }] },
            { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#283d6a' }] },
            { featureType: 'poi', elementType: 'labels.text.fill', stylers: [{ color: '#6f9ba5' }] },
            { featureType: 'poi', elementType: 'labels.text.stroke', stylers: [{ color: '#1d2c4d' }] },
            { featureType: 'poi.park', elementType: 'geometry.fill', stylers: [{ color: '#023e58' }] },
            { featureType: 'poi.park', elementType: 'labels.text.fill', stylers: [{ color: '#3C7680' }] },
            { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#304a7d' }] },
            { featureType: 'road', elementType: 'labels.text.fill', stylers: [{ color: '#98a5be' }] },
            { featureType: 'road', elementType: 'labels.text.stroke', stylers: [{ color: '#1d2c4d' }] },
            { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#2c6675' }] },
            { featureType: 'road.highway', elementType: 'geometry.stroke', stylers: [{ color: '#255763' }] },
            { featureType: 'road.highway', elementType: 'labels.text.fill', stylers: [{ color: '#b0d5ce' }] },
            { featureType: 'road.highway', elementType: 'labels.text.stroke', stylers: [{ color: '#023e58' }] },
            { featureType: 'transit', elementType: 'labels.text.fill', stylers: [{ color: '#98a5be' }] },
            { featureType: 'transit', elementType: 'labels.text.stroke', stylers: [{ color: '#1d2c4d' }] },
            { featureType: 'transit.line', elementType: 'geometry.fill', stylers: [{ color: '#283d6a' }] },
            { featureType: 'transit.station', elementType: 'geometry', stylers: [{ color: '#3a4762' }] },
            { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0e1626' }] },
            { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#4e6d70' }] }
        ];
    }

    /**
     * إضافة markers لـ Google Maps
     */
    function addGoogleMapsMarkers() {
        parkingsData.forEach(parking => {
            // إنشاء marker مخصص
            const marker = new google.maps.Marker({
                position: parking.position,
                map: map,
                title: parking.name,
                icon: {
                    path: google.maps.SymbolPath.CIRCLE,
                    scale: 12,
                    fillColor: '#3B82F6',
                    fillOpacity: 1,
                    strokeColor: '#FFFFFF',
                    strokeWeight: 3
                },
                animation: google.maps.Animation.DROP
            });

            // إضافة النقر
            marker.addListener('click', () => {
                if (onMarkerClick) {
                    onMarkerClick(parking);
                }
            });

            markers.push({ marker, parking });
        });
    }

    /**
     * تهيئة الخريطة البديلة (Fallback)
     */
    function initFallbackMap(container) {
        if (!container) return;

        // إنشاء خريطة مخصصة محسنة
        container.innerHTML = `
            <div class="map-fallback">
                <!-- Grid Pattern Background -->
                <div class="map-grid"></div>
                
                <!-- Animated Particles -->
                <div class="map-particles" id="map-particles"></div>
                
                <!-- Roads Overlay -->
                <div class="map-roads">
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path class="road-main" d="M0,50 L100,50" stroke="rgba(59,130,246,0.3)" stroke-width="2" fill="none"/>
                        <path class="road-main" d="M50,0 L50,100" stroke="rgba(59,130,246,0.3)" stroke-width="2" fill="none"/>
                        <path class="road-secondary" d="M20,20 L80,80" stroke="rgba(148,163,184,0.2)" stroke-width="1" fill="none"/>
                        <path class="road-secondary" d="M80,20 L20,80" stroke="rgba(148,163,184,0.2)" stroke-width="1" fill="none"/>
                    </svg>
                </div>
                
                <!-- Location Indicator -->
                <div class="map-center-indicator" id="map-center">
                    <div class="pulse-ring"></div>
                    <div class="pulse-ring delay"></div>
                    <div class="center-dot">
                        <i class="fas fa-map-marker-alt"></i>
                    </div>
                </div>
                
                <!-- Parking Markers Container -->
                <div class="parking-markers-container"></div>
                
                <!-- Map Controls -->
                <div class="map-controls">
                    <button class="map-control zoom-in" title="تكبير">
                        <i class="fas fa-plus"></i>
                    </button>
                    <button class="map-control zoom-out" title="تصغير">
                        <i class="fas fa-minus"></i>
                    </button>
                    <button class="map-control my-location" title="موقعي">
                        <i class="fas fa-crosshairs"></i>
                    </button>
                </div>
                
                <!-- Map Attribution -->
                <div class="map-attribution">
                    <span>Oran, Algeria</span>
                </div>
            </div>
        `;

        // إضافة particles متحركة
        createMapParticles();
        
        // إضافة markers
        setTimeout(() => {
            addFallbackMarkers(container);
        }, 300);

        console.log('🗺️ Using enhanced fallback map');
    }

    /**
     * إنشاء جزيئات متحركة في الخريطة
     */
    function createMapParticles() {
        const particlesContainer = document.getElementById('map-particles');
        if (!particlesContainer) return;

        // إنشاء 20 جزيئة
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation-delay: ${Math.random() * 5}s;
                animation-duration: ${5 + Math.random() * 5}s;
            `;
            particlesContainer.appendChild(particle);
        }
    }

    /**
     * إضافة markers للخريطة البديلة
     */
    function addFallbackMarkers(container) {
        const markersContainer = container.querySelector('.parking-markers-container');
        if (!markersContainer) return;

        parkingsData.forEach((parking, index) => {
            // حساب موقع الـ marker (نسبوي)
            const x = 20 + (index * 15);
            const y = 30 + (index * 10);

            const markerEl = document.createElement('div');
            markerEl.className = 'parking-marker';
            markerEl.style.left = `${x}%`;
            markerEl.style.top = `${y}%`;
            markerEl.dataset.parkingId = parking.id;

            // أيقونة وحالة التوفر
            const status = parking.prediction?.status || 'green';
            markerEl.innerHTML = `
                <i class="fas fa-parking"></i>
                <div class="marker-availability ${status}">
                    <i class="fas fa-circle"></i>
                </div>
            `;

            // إضافة النقر
            markerEl.addEventListener('click', () => {
                if (onMarkerClick) {
                    onMarkerClick(parking);
                }
                
                // تحديد marker
                document.querySelectorAll('.parking-marker').forEach(m => {
                    m.classList.remove('selected');
                });
                markerEl.classList.add('selected');
            });

            markersContainer.appendChild(markerEl);
        });
    }

    /**
     * تحديث markers بناءً على التنبؤات
     * @param {Array} predictions - مصفوفة التنبؤات
     */
    function updateMarkersWithPredictions(predictions) {
        if (isGoogleMapsLoaded) {
            // تحديث Google Maps markers
            markers.forEach(({ marker, parking }) => {
                const prediction = predictions.find(p => p.id === parking.id);
                if (prediction) {
                    // يمكن تحديث أيقونة marker هنا
                }
            });
        } else {
            // تحديث fallback markers
            document.querySelectorAll('.parking-marker').forEach(markerEl => {
                const parkingId = markerEl.dataset.parkingId;
                const prediction = predictions.find(p => p.id === parkingId);
                
                if (prediction) {
                    const availability = markerEl.querySelector('.marker-availability');
                    if (availability) {
                        availability.classList.remove('green', 'yellow', 'red');
                        availability.classList.add(prediction.status);
                    }
                }
            });
        }
    }

    /**
     * تحريك الخريطة إلى موقف معين
     * @param {Object} parking - بيانات الموقف
     */
    function panToParking(parking) {
        if (isGoogleMapsLoaded && map) {
            map.panTo(parking.position);
            map.setZoom(15);
        }
        // للخريطة البديلة، يمكن إضافة تحريك هنا
    }

    /**
     * إعادة تعيين موقع الخريطة
     */
    function resetView() {
        if (isGoogleMapsLoaded && map) {
            map.setCenter(DEFAULT_CENTER);
            map.setZoom(DEFAULT_ZOOM);
        }
    }

    /**
     * الحصول على بيانات المواقف
     * @returns {Array} - مصفوفة المواقف
     */
    function getParkings() {
        return parkingsData;
    }

    /**
     * الحصول على موقف معين
     * @param {string} id - معرف الموقف
     * @returns {Object|null} - بيانات الموقف
     */
    function getParkingById(id) {
        return parkingsData.find(p => p.id === id) || null;
    }

    /**
     * تحميل Google Maps API
     * @param {string} apiKey - مفتاح API
     */
    function loadGoogleMapsAPI(apiKey) {
        if (document.querySelector('script[src*="maps.googleapis"]')) {
            return; // Already loaded
        }

        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
        script.async = true;
        script.defer = true;
        
        script.onload = () => {
            console.log('✅ Google Maps API loaded');
        };
        
        script.onerror = () => {
            console.warn('⚠️ Failed to load Google Maps API, using fallback');
        };

        document.head.appendChild(script);
    }

    // ============================================
    // Export Public API
    // ============================================

    return {
        init,
        loadGoogleMapsAPI,
        getParkings,
        getParkingById,
        updateMarkersWithPredictions,
        panToParking,
        resetView,
        DEFAULT_CENTER,
        DEFAULT_ZOOM
    };

})();

// ============================================
// Export for global use
// ============================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = MapManager;
}