/**
 * Parkly DZ - UI Components
 * مكونات واجهة المستخدم
 */

const UI = (function() {
    'use strict';

    // ============================================
    // DOM Elements / عناصر DOM
    // ============================================
    
    let elements = {};

    /**
     * تهيئة عناصر DOM
     */
    function initElements() {
        elements = {
            // Bottom Sheet
            bottomSheet: document.getElementById('bottom-sheet'),
            sheetHandle: document.querySelector('.sheet-handle'),
            sheetEmpty: document.getElementById('sheet-empty'),
            sheetDetails: document.getElementById('sheet-details'),
            
            // Parking Details
            parkingName: document.getElementById('parking-name'),
            parkingAddress: document.getElementById('parking-address'),
            
            // AI Stats
            availableSpots: document.getElementById('available-spots'),
            confidence: document.getElementById('confidence'),
            availabilityStatus: document.getElementById('availability-status'),
            
            // Pricing
            hourlyPrice: document.getElementById('hourly-price'),
            dailyPrice: document.getElementById('daily-price'),
            btnPrice: document.getElementById('btn-price'),
            
            // Buttons
            bookBtn: document.getElementById('book-btn'),
            
            // Toast
            toastContainer: document.getElementById('toast-container'),
            
            // Search
            searchInput: document.getElementById('search-input')
        };
    }

    // ============================================
    // Bottom Sheet Functions
    // ============================================

    /**
     * فتح الـ Bottom Sheet
     */
    function expandBottomSheet() {
        if (elements.bottomSheet) {
            elements.bottomSheet.classList.add('expanded');
        }
    }

    /**
     * إغلاق الـ Bottom Sheet
     */
    function collapseBottomSheet() {
        if (elements.bottomSheet) {
            elements.bottomSheet.classList.remove('expanded');
        }
    }

    /**
     * تبديل حالة الـ Bottom Sheet
     */
    function toggleBottomSheet() {
        if (elements.bottomSheet) {
            elements.bottomSheet.classList.toggle('expanded');
        }
    }

    /**
     * إظهار تفاصيل الموقف
     * @param {Object} parking - بيانات الموقف
     */
    function showParkingDetails(parking) {
        if (!elements.sheetEmpty || !elements.sheetDetails) return;

        // إخفاء Empty state
        elements.sheetEmpty.classList.add('hidden');
        elements.sheetDetails.classList.remove('hidden');

        // تحديث البيانات
        updateParkingInfo(parking);
        
        // فتح الـ Sheet
        expandBottomSheet();
    }

    /**
     * تحديث معلومات الموقف
     */
    function updateParkingInfo(parking) {
        if (elements.parkingName) {
            elements.parkingName.textContent = parking.name;
        }
        if (elements.parkingAddress) {
            elements.parkingAddress.textContent = parking.address;
        }
        if (elements.hourlyPrice) {
            elements.hourlyPrice.textContent = `${parking.pricePerHour} د.ج`;
        }
        if (elements.dailyPrice) {
            elements.dailyPrice.textContent = `${parking.pricePerDay} د.ج`;
        }
        if (elements.btnPrice) {
            elements.btnPrice.textContent = `${parking.pricePerHour} د.ج/س`;
        }
    }

    /**
     * إخفاء تفاصيل الموقف وإظهار Empty state
     */
    function hideParkingDetails() {
        if (!elements.sheetEmpty || !elements.sheetDetails) return;

        elements.sheetDetails.classList.add('hidden');
        elements.sheetEmpty.classList.remove('hidden');
        
        collapseBottomSheet();
    }

    // ============================================
    // AI Stats Functions
    // ============================================

    /**
     * تحديث إحصائيات AI
     * @param {Object} prediction - نتيجة التنبؤ
     */
    function updateAIStats(prediction) {
        if (!prediction) return;

        // تحديث الأماكن المتاحة مع Animation
        if (elements.availableSpots) {
            animateNumber(elements.availableSpots, prediction.availableSpots);
        }

        // تحديث الدقة
        if (elements.confidence) {
            elements.confidence.textContent = `${prediction.confidence}%`;
        }

        // تحديث حالة التوفر
        if (elements.availabilityStatus) {
            updateAvailabilityIndicator(prediction);
        }
    }

    /**
     * تحديث مؤشر التوفر
     */
    function updateAvailabilityIndicator(prediction) {
        if (!elements.availabilityStatus) return;

        // إزالة所有的状态类
        elements.availabilityStatus.classList.remove('green', 'yellow', 'red');
        
        // إضافة الحالة الجديدة
        elements.availabilityStatus.classList.add(prediction.status);

        // تحديث النص
        const statusText = elements.availabilityStatus.querySelector('.status-text');
        if (statusText) {
            statusText.textContent = prediction.statusText;
        }
    }

    /**
     * تحريك الأرقام (Animation)
     * @param {HTMLElement} element - العنصر
     * @param {number} targetValue - القيمة المستهدفة
     */
    function animateNumber(element, targetValue) {
        if (!element) return;

        const currentValue = parseInt(element.textContent) || 0;
        const duration = 500;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // استخدام دالة easing
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.round(currentValue + (targetValue - currentValue) * eased);
            
            element.textContent = value;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    // ============================================
    // Toast Notifications
    // ============================================

    /**
     * إظهار toast notification
     * @param {string} message - الرسالة
     * @param {string} type - النوع (success/error/warning/info)
     * @param {number} duration - المدة بالمللي ثانية
     */
    function showToast(message, type = 'success', duration = 3000) {
        if (!elements.toastContainer) return;

        // إنشاء عنصر Toast
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        // أيقونة حسب النوع
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        
        toast.innerHTML = `
            <i class="fas ${icons[type] || icons.info}"></i>
            <span>${message}</span>
        `;

        // إضافة إلى الحاوية
        elements.toastContainer.appendChild(toast);
        
        // Trigger reflow for animation
        requestAnimationFrame(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateY(0)';
        });

        // إزالة بعد المدة
        setTimeout(() => {
            toast.classList.add('hiding');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, duration);
    }

    /**
     * إظهار toast نجاح
     */
    function showSuccess(message) {
        showToast(message, 'success');
    }

    /**
     * إظهار toast خطأ
     */
    function showError(message) {
        showToast(message, 'error');
    }

    /**
     * إظهار toast تحذير
     */
    function showWarning(message) {
        showToast(message, 'warning');
    }

    /**
     * إظهار toast معلومات
     */
    function showInfo(message) {
        showToast(message, 'info');
    }

    // ============================================
    // Button States
    // ============================================

    /**
     * تفعيل وضع التحميل للزر
     * @param {HTMLElement} button - الزر
     * @param {boolean} loading - حالة التحميل
     */
    function setButtonLoading(button, loading = true) {
        if (!button) return;

        const btnText = button.querySelector('.btn-text');
        const btnLoader = button.querySelector('.btn-loader');

        if (loading) {
            button.disabled = true;
            if (btnText) btnText.classList.add('hidden');
            if (btnLoader) btnLoader.classList.remove('hidden');
        } else {
            button.disabled = false;
            if (btnText) btnText.classList.remove('hidden');
            if (btnLoader) btnLoader.classList.add('hidden');
        }
    }

    // ============================================
    // Search Functions
    // ============================================

    /**
     * البحث عن موقف
     * @param {string} query - نص البحث
     * @param {Array} parkings - مصفوفة المواقف
     * @returns {Array} - النتائج
     */
    function searchParkings(query, parkings) {
        if (!query || !parkings) return parkings;

        const lowerQuery = query.toLowerCase();
        
        return parkings.filter(parking => 
            parking.name.toLowerCase().includes(lowerQuery) ||
            parking.address.toLowerCase().includes(lowerQuery)
        );
    }

    // ============================================
    // Map Markers
    // ============================================

    /**
     * إنشاء marker للموقف
     * @param {Object} parking - بيانات الموقف
     * @param {Function} onClick - دالة النقر
     * @returns {HTMLElement} - عنصر Marker
     */
    function createParkingMarker(parking, onClick) {
        const marker = document.createElement('div');
        marker.className = 'parking-marker';
        marker.dataset.parkingId = parking.id;
        
        // أيقونة الموقف
        marker.innerHTML = `
            <i class="fas fa-parking"></i>
            <div class="marker-availability ${parking.prediction?.status || 'green'}">
                <i class="fas fa-circle"></i>
            </div>
        `;

        // إضافة النقر
        marker.addEventListener('click', () => {
            if (onClick) onClick(parking);
        });

        return marker;
    }

    /**
     * تحديث حالة marker
     * @param {HTMLElement} marker - عنصر Marker
     * @param {string} status - الحالة
     */
    function updateMarkerStatus(marker, status) {
        const availability = marker.querySelector('.marker-availability');
        if (availability) {
            availability.classList.remove('green', 'yellow', 'red');
            availability.classList.add(status);
        }
    }

    /**
     * تحديد marker معين
     * @param {HTMLElement} marker - عنصر Marker
     */
    function selectMarker(marker) {
        // إزالة التحديد من所有的 markers
        document.querySelectorAll('.parking-marker').forEach(m => {
            m.classList.remove('selected');
        });
        
        // تحديد marker الحالي
        if (marker) {
            marker.classList.add('selected');
        }
    }

    // ============================================
    // Initialize
    // ============================================

    /**
     * تهيئة UI
     */
    function init() {
        initElements();
        setupEventListeners();
    }

    /**
     * إعداد مستمعي الأحداث
     */
    function setupEventListeners() {
        // Bottom Sheet drag
        if (elements.sheetHandle) {
            elements.sheetHandle.addEventListener('click', toggleBottomSheet);
        }

        // Touch drag for mobile
        if (elements.bottomSheet) {
            let startY = 0;
            let currentY = 0;

            elements.bottomSheet.addEventListener('touchstart', (e) => {
                startY = e.touches[0].clientY;
            });

            elements.bottomSheet.addEventListener('touchmove', (e) => {
                currentY = e.touches[0].clientY;
                const diff = startY - currentY;
                
                if (diff > 0) {
                    expandBottomSheet();
                } else if (diff < 0) {
                    collapseBottomSheet();
                }
            });
        }
    }

    // ============================================
    // Export Public API
    // ============================================

    return {
        init,
        // Bottom Sheet
        expandBottomSheet,
        collapseBottomSheet,
        toggleBottomSheet,
        showParkingDetails,
        hideParkingDetails,
        updateParkingInfo,
        
        // AI Stats
        updateAIStats,
        animateNumber,
        
        // Toast
        showToast,
        showSuccess,
        showError,
        showWarning,
        showInfo,
        
        // Buttons
        setButtonLoading,
        
        // Search
        searchParkings,
        
        // Markers
        createParkingMarker,
        updateMarkerStatus,
        selectMarker
    };

})();

// ============================================
// Auto-initialize when DOM is ready
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    UI.init();
});