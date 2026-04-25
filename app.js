/**
 * Parkly DZ - Main Application
 * التطبيق الرئيسي
 */

const App = (function() {
    'use strict';

    // ============================================
    // Private Variables / المتغيرات الخاصة
    // ============================================
    
    let parkings = [];
    let selectedParking = null;
    let updateInterval = null;

    // ============================================
    // Initialization / التهيئة
    // ============================================

    /**
     * تهيئة التطبيق
     */
    function init() {
        console.log('🚀 Parkly DZ initializing...');
        
        // تحميل بيانات المواقف
        loadParkingsData();
        
        // تهيئة الخريطة
        initMap();
        
        // إعداد نظام الحجز
        setupBooking();
        
        // إعداد البحث
        setupSearch();
        
        // بدء تحديثات AI
        startAIUpdates();
        
        // إضافة بعض بيانات الاختبار
        addDemoBookings();
        
        console.log('✅ Parkly DZ ready!');
    }

    /**
     * تحميل بيانات المواقف
     */
    function loadParkingsData() {
        // الحصول على بيانات المواقف من MapManager
        parkings = MapManager.getParkings();
        
        // إضافة تنبؤات AI لكل موقف
        parkings = parkings.map(parking => ({
            ...parking,
            prediction: AIPrediction.predictAvailability(parking)
        }));
        
        console.log(`📍 Loaded ${parkings.length} parkings`);
    }

    /**
     * تهيئة الخريطة
     */
    function initMap() {
        // Use the placeholder container for fallback map
        const mapContainer = document.getElementById('map-placeholder');
        
        if (mapContainer) {
            // Clear loading content
            mapContainer.innerHTML = '';
            
            // Initialize the fallback map
            MapManager.init(mapContainer, handleMarkerClick);
            
            // Update markers with predictions after a short delay
            setTimeout(() => {
                MapManager.updateMarkersWithPredictions(parkings);
            }, 800);
        }
    }

    /**
     * إعداد نظام الحجز
     */
    function setupBooking() {
        Booking.setup((booking) => {
            // تحديث واجهة المستخدم بعد الحجز
            updateParkingAfterBooking(booking.parkingId);
        });
    }

    /**
     * إعداد البحث
     */
    function setupSearch() {
        const searchInput = document.getElementById('search-input');
        
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                handleSearch(e.target.value);
            });
            
            searchInput.addEventListener('focus', () => {
                searchInput.parentElement.classList.add('focused');
            });
            
            searchInput.addEventListener('blur', () => {
                searchInput.parentElement.classList.remove('focused');
            });
        }
    }

    // ============================================
    // Event Handlers / معالجة الأحداث
    // ============================================

    /**
     * معالجة النقر على marker
     * @param {Object} parking - بيانات الموقف
     */
    function handleMarkerClick(parking) {
        // البحث عن الموقف في المصفوفة المحدثة
        selectedParking = parkings.find(p => p.id === parking.id) || parking;
        
        // تحديث UI
        UI.showParkingDetails(selectedParking);
        
        // تحديث إحصائيات AI
        if (selectedParking.prediction) {
            UI.updateAIStats(selectedParking.prediction);
        }
        
        // إعداد نظام الحجز
        Booking.setCurrentParking(selectedParking);
        
        // تحريك الخريطة
        MapManager.panToParking(selectedParking);
        
        console.log(`📍 Selected parking: ${selectedParking.name}`);
    }

    /**
     * معالجة البحث
     * @param {string} query - نص البحث
     */
    function handleSearch(query) {
        if (!query) {
            // إعادة تعيين العرض
            MapManager.updateMarkersWithPredictions(parkings);
            return;
        }
        
        // تصفية المواقف
        const filtered = parkings.filter(p => 
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.address.toLowerCase().includes(query.toLowerCase())
        );
        
        // يمكن إضافة تأثير بصري للبحث هنا
        console.log(`🔍 Search: "${query}" - Found ${filtered.length} results`);
    }

    /**
     * تحديث الموقف بعد الحجز
     * @param {string} parkingId - معرف الموقف
     */
    function updateParkingAfterBooking(parkingId) {
        // تقليل الأماكن المتاحة
        const index = parkings.findIndex(p => p.id === parkingId);
        if (index !== -1 && parkings[index].prediction) {
            parkings[index].prediction.availableSpots = Math.max(
                0, 
                parkings[index].prediction.availableSpots - 1
            );
            
            // تحديث الحالة
            parkings[index].prediction.status = AIPrediction.getAvailabilityStatus(
                parkings[index].prediction.availableSpots,
                parkings[index].prediction.totalSpots
            );
            
            // تحديث UI
            if (selectedParking && selectedParking.id === parkingId) {
                UI.updateAIStats(parkings[index].prediction);
            }
            
            // تحديث markers
            MapManager.updateMarkersWithPredictions(parkings);
        }
    }

    // ============================================
    // AI Updates / تحديثات الذكاء الاصطناعي
    // ============================================

    /**
     * بدء تحديثات AI الدورية
     */
    function startAIUpdates() {
        // تحديث فوري
        updateAllPredictions();
        
        // تحديث كل 5 ثواني
        updateInterval = setInterval(() => {
            updateAllPredictions();
        }, AIPrediction.UPDATE_INTERVAL);
        
        console.log('🤖 AI updates started');
    }

    /**
     * تحديث جميع التنبؤات
     */
    function updateAllPredictions() {
        parkings = parkings.map(parking => ({
            ...parking,
            prediction: AIPrediction.predictAvailability(parking)
        }));
        
        // تحديث UI إذا كان هناك موقف محدد
        if (selectedParking && selectedParking.prediction) {
            const updated = parkings.find(p => p.id === selectedParking.id);
            if (updated) {
                UI.updateAIStats(updated.prediction);
            }
        }
        
        // تحديث markers
        MapManager.updateMarkersWithPredictions(parkings);
    }

    /**
     * إيقاف تحديثات AI
     */
    function stopAIUpdates() {
        if (updateInterval) {
            clearInterval(updateInterval);
            updateInterval = null;
        }
    }

    // ============================================
    // Demo Data / بيانات التجريب
    // ============================================

    /**
     * إضافة حجوزات تجريبية
     */
    function addDemoBookings() {
        const existingBookings = Booking.getAllBookings();
        
        if (existingBookings.length === 0) {
            // إضافة بعض الحجوزات التجريبية
            const demoBookings = [
                {
                    id: 'BK-DEMO-001',
                    parkingId: 'parking-1',
                    parkingName: 'موقف وسط المدينة',
                    parkingAddress: 'شارع جمال عبد الناصر، وهران',
                    pricePerHour: 50,
                    bookedAt: new Date(Date.now() - 3600000).toISOString(),
                    status: 'confirmed'
                },
                {
                    id: 'BK-DEMO-002',
                    parkingId: 'parking-2',
                    parkingName: 'موقف حي السلام',
                    parkingAddress: 'حي السلام، وهران',
                    pricePerHour: 40,
                    bookedAt: new Date(Date.now() - 7200000).toISOString(),
                    status: 'confirmed'
                },
                {
                    id: 'BK-DEMO-003',
                    parkingId: 'parking-3',
                    parkingName: 'موقف جامعة وهران',
                    parkingAddress: 'حرم جامعة وهران الجديد',
                    pricePerHour: 30,
                    bookedAt: new Date(Date.now() - 10800000).toISOString(),
                    status: 'confirmed'
                }
            ];
            
            // حفظ في localStorage
            localStorage.setItem('parkly_bookings', JSON.stringify(demoBookings));
        }
    }

    // ============================================
    // Utility Functions / الدوال المساعدة
    // ============================================

    /**
     * الحصول على إحصائيات التطبيق
     */
    function getStats() {
        return {
            parkings: parkings.length,
            bookings: Booking.getStats(),
            ai: AIPrediction.getPredictionStats(parkings)
        };
    }

    /**
     * تنظيف الموارد
     */
    function cleanup() {
        stopAIUpdates();
        console.log('🧹 App cleanup complete');
    }

    // ============================================
    // Export Public API
    // ============================================

    return {
        init,
        cleanup,
        getStats,
        parkings: () => parkings,
        selectedParking: () => selectedParking
    };

})();

// ============================================
// Auto-initialize when DOM is ready
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// ============================================
// Cleanup on page unload
// ============================================

window.addEventListener('beforeunload', () => {
    App.cleanup();
});