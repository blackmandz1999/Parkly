/**
 * Parkly DZ - Booking System
 * نظام الحجز
 */

const Booking = (function() {
    'use strict';

    // ============================================
    // Private Variables / المتغيرات الخاصة
    // ============================================
    
    const STORAGE_KEY = 'parkly_bookings';
    let currentParking = null;
    let onBookingComplete = null;

    // ============================================
    // Private Functions / الدوال الخاصة
    // ============================================

    /**
     * الحصول على جميع الحجوزات من localStorage
     */
    function getBookings() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('Error reading bookings:', e);
            return [];
        }
    }

    /**
     * حفظ الحجوزات في localStorage
     */
    function saveBookings(bookings) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
            return true;
        } catch (e) {
            console.error('Error saving bookings:', e);
            return false;
        }
    }

    /**
     * إنشاء معرف فريد للحجز
     */
    function generateBookingId() {
        const timestamp = Date.now().toString(36);
        const random = Math.random().toString(36).substr(2, 5);
        return `BK-${timestamp}-${random}`.toUpperCase();
    }

    /**
     * التحقق من صحة بيانات الحجز
     */
    function validateBooking(parking) {
        if (!parking) {
            return { valid: false, error: 'لم يتم اختيار موقف' };
        }
        
        if (!parking.id || !parking.name) {
            return { valid: false, error: 'بيانات الموقف غير كاملة' };
        }

        // التحقق من التوفر
        if (parking.prediction && parking.prediction.availableSpots <= 0) {
            return { valid: false, error: 'لا توجد أماكن متاحة في هذا الموقف' };
        }

        return { valid: true };
    }

    /**
     * إنشاء كائن الحجز
     */
    function createBookingObject(parking) {
        return {
            id: generateBookingId(),
            parkingId: parking.id,
            parkingName: parking.name,
            parkingAddress: parking.address,
            pricePerHour: parking.pricePerHour,
            pricePerDay: parking.pricePerDay,
            bookedAt: new Date().toISOString(),
            status: 'confirmed',
            userAgent: navigator.userAgent
        };
    }

    // ============================================
    // Public API / الواجهة العامة
    // ============================================

    /**
     * إعداد نظام الحجز
     * @param {Function} callback - دالة الاستدعاء عند اكتمال الحجز
     */
    function setup(callback) {
        onBookingComplete = callback;
        
        // ربط زر الحجز
        const bookBtn = document.getElementById('book-btn');
        if (bookBtn) {
            bookBtn.addEventListener('click', () => {
                if (currentParking) {
                    makeBooking(currentParking);
                }
            });
        }
    }

    /**
     * تحديد الموقف الحالي للحجز
     * @param {Object} parking - بيانات الموقف
     */
    function setCurrentParking(parking) {
        currentParking = parking;
    }

    /**
     * إجراء الحجز
     * @param {Object} parking - بيانات الموقف
     * @returns {Promise} - نتيجة الحجز
     */
    function makeBooking(parking) {
        return new Promise((resolve, reject) => {
            // التحقق من الصحة
            const validation = validateBooking(parking);
            if (!validation.valid) {
                reject(new Error(validation.error));
                return;
            }

            // تفعيل التحميل مع تأثير بصري
            const bookBtn = document.getElementById('book-btn');
            if (bookBtn) {
                bookBtn.classList.add('loading-state');
            }
            UI.setButtonLoading(bookBtn, true);

            // محاكاة طلب الشبكة (1.5 ثانية)
            setTimeout(() => {
                try {
                    // إنشاء الحجز
                    const booking = createBookingObject(parking);
                    
                    // حفظ في localStorage
                    const bookings = getBookings();
                    bookings.unshift(booking); // إضافة في البداية
                    saveBookings(bookings);

                    // تحديث واجهة المستخدم
                    UI.setButtonLoading(bookBtn, false);
                    if (bookBtn) {
                        bookBtn.classList.remove('loading-state');
                        bookBtn.classList.add('booking-success');
                        setTimeout(() => bookBtn.classList.remove('booking-success'), 500);
                    }
                    UI.showSuccess(`تم الحجز بنجاح! رقم الحجز: ${booking.id}`);
                    
                    // استدعاء callback إذا وجد
                    if (onBookingComplete) {
                        onBookingComplete(booking);
                    }

                    resolve(booking);
                } catch (error) {
                    UI.setButtonLoading(bookBtn, false);
                    if (bookBtn) {
                        bookBtn.classList.remove('loading-state');
                    }
                    UI.showError('حدث خطأ أثناء الحجز. يرجى المحاولة مرة أخرى.');
                    reject(error);
                }
            }, 1500);
        });
    }

    /**
     * الحصول على جميع الحجوزات
     * @returns {Array} - مصفوفة الحجوزات
     */
    function getAllBookings() {
        return getBookings();
    }

    /**
     * الحصول على حجز معين
     * @param {string} bookingId - معرف الحجز
     * @returns {Object|null} - بيانات الحجز
     */
    function getBooking(bookingId) {
        const bookings = getBookings();
        return bookings.find(b => b.id === bookingId) || null;
    }

    /**
     * الحصول على حجوزات موقف معين
     * @param {string} parkingId - معرف الموقف
     * @returns {Array} - مصفوفة الحجوزات
     */
    function getBookingsByParking(parkingId) {
        const bookings = getBookings();
        return bookings.filter(b => b.parkingId === parkingId);
    }

    /**
     * إلغاء حجز
     * @param {string} bookingId - معرف الحجز
     * @returns {boolean} - نجاح الإلغاء
     */
    function cancelBooking(bookingId) {
        const bookings = getBookings();
        const index = bookings.findIndex(b => b.id === bookingId);
        
        if (index !== -1) {
            bookings[index].status = 'cancelled';
            bookings[index].cancelledAt = new Date().toISOString();
            saveBookings(bookings);
            return true;
        }
        
        return false;
    }

    /**
     * الحصول على إحصائيات الحجوزات
     * @returns {Object} - الإحصائيات
     */
    function getStats() {
        const bookings = getBookings();
        
        const totalBookings = bookings.length;
        const confirmedBookings = bookings.filter(b => b.status === 'confirmed').length;
        const cancelledBookings = bookings.filter(b => b.status === 'cancelled').length;
        
        // حساب الإيرادات
        const totalRevenue = bookings
            .filter(b => b.status === 'confirmed')
            .reduce((sum, b) => sum + (b.pricePerHour || 0), 0);

        // حجوزات اليوم
        const today = new Date().toDateString();
        const todayBookings = bookings.filter(b => 
            new Date(b.bookedAt).toDateString() === today
        );

        return {
            total: totalBookings,
            confirmed: confirmedBookings,
            cancelled: cancelledBookings,
            today: todayBookings.length,
            totalRevenue: totalRevenue,
            recentBookings: bookings.slice(0, 10)
        };
    }

    /**
     * مسح جميع الحجوزات (للاختبار)
     */
    function clearAllBookings() {
        localStorage.removeItem(STORAGE_KEY);
    }

    // ============================================
    // Export Public API
    // ============================================

    return {
        setup,
        setCurrentParking,
        makeBooking,
        getAllBookings,
        getBooking,
        getBookingsByParking,
        cancelBooking,
        getStats,
        clearAllBookings
    };

})();

// ============================================
// Export for global use
// ============================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = Booking;
}