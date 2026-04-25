/**
 * Parkly DZ - AI Prediction System
 * نظام التنبؤ الذكي للمدى المتاح
 */

const AIPrediction = (function() {
    'use strict';

    // ============================================
    // Private Variables / المتغيرات الخاصة
    // ============================================
    
    // ساعات الذروة في الجزائر (Oran)
    const PEAK_HOURS = [8, 9, 10, 17, 18, 19, 20];
    
    // أيام نهاية الأسبوع
    const WEEKEND_DAYS = [5, 6]; // Friday, Saturday
    
    // تحديث كل 5 ثواني
    const UPDATE_INTERVAL = 5000;

    // ============================================
    // Private Functions / الدوال الخاصة
    // ============================================

    /**
     * الحصول على الساعة الحالية
     */
    function getCurrentHour() {
        return new Date().getHours();
    }

    /**
     * التحقق مما إذا كان الوقت ضمن ساعة الذروة
     */
    function isPeakHour(hour) {
        return PEAK_HOURS.includes(hour);
    }

    /**
     * حساب معامل الازدحام بناءً على الوقت
     * @param {number} hour - الساعة
     * @returns {number} - معامل الازدحام (0-1)
     */
    function getCongestionFactor(hour) {
        const currentHour = hour || getCurrentHour();
        
        // عوامل مختلفة حسب الوقت
        let factor = 0.3; // أساسي

        // إضافة تأثير ساعات الذروة
        if (isPeakHour(currentHour)) {
            factor += 0.4;
        }

        // تأثير الصباح (6-10)
        if (currentHour >= 6 && currentHour <= 10) {
            factor += 0.2;
        }

        // تأثير المساء (16-21)
        if (currentHour >= 16 && currentHour <= 21) {
            factor += 0.25;
        }

        // تأثير الليل (منخفض)
        if (currentHour >= 22 || currentHour <= 5) {
            factor -= 0.15;
        }

        return Math.max(0, Math.min(1, factor));
    }

    /**
     * الحصول على حالة التوفر
     * @param {number} availableSpots - الأماكن المتاحة
     * @param {number} totalSpots - إجمالي الأماكن
     * @returns {string} - الحالة (green/yellow/red)
     */
    function getAvailabilityStatus(availableSpots, totalSpots) {
        const percentage = (availableSpots / totalSpots) * 100;
        
        if (percentage > 50) return 'green';
        if (percentage > 20) return 'yellow';
        return 'red';
    }

    /**
     * حساب دقة التنبؤ
     * @param {number} hour - الساعة
     * @returns {number} - نسبة الدقة (0-100)
     */
    function calculateConfidence(hour) {
        let confidence = 70; // أساسي

        // زيادة الدقة في ساعات الذروة (بيانات أكثر)
        if (isPeakHour(hour)) {
            confidence += 15;
        }

        // تقليل الدقة في ساعات متأخرة من الليل
        if (hour >= 23 || hour <= 4) {
            confidence -= 10;
        }

        return Math.max(50, Math.min(95, confidence));
    }

    /**
     * إضافة عشوائية صغيرة للتنبؤ (محاكاة AI)
     * @param {number} value - القيمة الأساسية
     * @param {number} variance - نطاق العشوائية
     * @returns {number} - القيمة النهائية
     */
    function addNoise(value, variance) {
        const noise = (Math.random() - 0.5) * variance * 2;
        return Math.max(0, Math.round(value + noise));
    }

    // ============================================
    // Public API / الواجهة العامة
    // ============================================

    /**
     * التنبؤ بتوفر الأماكن في موقف سيارات
     * @param {Object} parking - بيانات الموقف
     * @param {Date|string} time - الوقت (اختياري)
     * @returns {Object} - نتيجة التنبؤ
     */
    function predictAvailability(parking, time) {
        const date = time ? new Date(time) : new Date();
        const hour = date.getHours();
        const day = date.getDay();

        // حساب السعة المتوقعة
        const totalSpots = parking.capacity || 100;
        const congestionFactor = getCongestionFactor(hour);
        
        // حساب الأماكن المتوقعة
        let expectedAvailable = Math.round(
            totalSpots * (1 - congestionFactor)
        );

        // إضافة العشوائية
        expectedAvailable = addNoise(expectedAvailable, 5);

        // التأكد من الحدود
        expectedAvailable = Math.max(0, Math.min(totalSpots, expectedAvailable));

        // حساب الدقة
        const confidence = calculateConfidence(hour);

        // الحصول على الحالة
        const status = getAvailabilityStatus(expectedAvailable, totalSpots);

        // نصح حالة التوفر
        const statusText = getStatusText(status, expectedAvailable);

        return {
            availableSpots: expectedAvailable,
            totalSpots: totalSpots,
            status: status,
            statusText: statusText,
            confidence: confidence,
            lastUpdated: date.toISOString(),
            nextUpdate: new Date(Date.now() + UPDATE_INTERVAL).toISOString()
        };
    }

    /**
     * الحصول على نصح الحالة
     */
    function getStatusText(status, spots) {
        const texts = {
            green: {
                ar: `متاح ${spots} أماكن`,
                en: `${spots} spots available`
            },
            yellow: {
                ar: `محدود ${spots} أماكن`,
                en: `Limited ${spots} spots`
            },
            red: {
                ar: `ممتلئ تقريباً`,
                en: `Almost full`
            }
        };
        return texts[status]?.ar || texts.green.ar;
    }

    /**
     * تحديث التنبؤات لجميع المواقف
     * @param {Array} parkings - مصفوفة المواقف
     * @returns {Array} - المواقف المحدثة
     */
    function updateAllPredictions(parkings) {
        return parkings.map(parking => ({
            ...parking,
            prediction: predictAvailability(parking)
        }));
    }

    /**
     * الحصول على إحصائيات التنبؤ
     * @param {Array} parkings - مصفوفة المواقف
     * @returns {Object} - الإحصائيات
     */
    function getPredictionStats(parkings) {
        const predictions = parkings.map(p => p.prediction || predictAvailability(p));
        
        const totalAvailable = predictions.reduce((sum, p) => sum + p.availableSpots, 0);
        const totalCapacity = predictions.reduce((sum, p) => sum + p.totalSpots, 0);
        const avgConfidence = predictions.reduce((sum, p) => sum + p.confidence, 0) / predictions.length;

        return {
            totalAvailable,
            totalCapacity,
            occupancyRate: ((totalCapacity - totalAvailable) / totalCapacity * 100).toFixed(1),
            averageConfidence: Math.round(avgConfidence),
            status: getAvailabilityStatus(totalAvailable, totalCapacity)
        };
    }

    // ============================================
    // Export Public API
    // ============================================

    return {
        predictAvailability,
        updateAllPredictions,
        getPredictionStats,
        getCongestionFactor,
        isPeakHour,
        UPDATE_INTERVAL
    };

})();

// ============================================
// Export for global use
// ============================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = AIPrediction;
}