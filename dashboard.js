/**
 * Parkly DZ - Dashboard Logic
 * لوحة الإدارة
 */

const Dashboard = (function() {
    'use strict';

    // ============================================
    // DOM Elements
    // ============================================
    
    let elements = {};

    /**
     * تهيئة عناصر DOM
     */
    function initElements() {
        elements = {
            // Stats
            totalBookings: document.getElementById('total-bookings'),
            totalRevenue: document.getElementById('total-revenue'),
            occupancyRate: document.getElementById('occupancy-rate'),
            todayBookings: document.getElementById('today-bookings'),
            
            // Charts
            bookingsChart: document.getElementById('bookings-chart'),
            parkingsChart: document.getElementById('parkings-chart'),
            
            // Table
            bookingsTbody: document.getElementById('bookings-tbody')
        };
    }

    // ============================================
    // Stats Functions
    // ============================================

    /**
     * تحديث الإحصائيات
     */
    function updateStats() {
        const stats = Booking.getStats();
        
        // تحديث الأرقام مع Animation
        animateNumber(elements.totalBookings, stats.total);
        animateNumber(elements.totalRevenue, stats.totalRevenue);
        animateNumber(elements.todayBookings, stats.today);
        
        // معدل الإشغال (محاكاة)
        const occupancy = Math.round(65 + Math.random() * 20);
        if (elements.occupancyRate) {
            elements.occupancyRate.textContent = `${occupancy}%`;
        }
    }

    /**
     * تحريك الأرقام
     */
    function animateNumber(element, targetValue) {
        if (!element) return;

        const currentValue = parseInt(element.textContent) || 0;
        const duration = 1000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.round(currentValue + (targetValue - currentValue) * eased);
            
            element.textContent = value.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    // ============================================
    // Charts Functions
    // ============================================

    /**
     * إنشاء رسم الأعمدة
     */
    function createBarChart() {
        if (!elements.bookingsChart) return;

        // بيانات تجريبية للأيام
        const data = [45, 62, 38, 75, 52, 88, 70];
        const maxValue = Math.max(...data);

        let html = '';
        data.forEach((value, index) => {
            const height = (value / maxValue) * 100;
            html += `<div class="bar" style="height: ${height}%;" data-value="${value}"></div>`;
        });

        elements.bookingsChart.innerHTML = html;
    }

    /**
     * إنشاء رسم الدونات
     */
    function createDonutChart() {
        // الرسم يتم عبر CSS في dashboard.css
        console.log('Donut chart created via CSS');
    }

    // ============================================
    // Table Functions
    // ============================================

    /**
     * تحديث جدول الحجوزات
     */
    function updateBookingsTable() {
        if (!elements.bookingsTbody) return;

        const bookings = Booking.getAllBookings();
        
        if (bookings.length === 0) {
            elements.bookingsTbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 40px; color: var(--text-muted);">
                        <i class="fas fa-inbox" style="font-size: 32px; margin-bottom: 8px; display: block;"></i>
                        لا توجد حجوزات
                    </td>
                </tr>
            `;
            return;
        }

        let html = '';
        bookings.slice(0, 10).forEach(booking => {
            const date = new Date(booking.bookedAt);
            const formattedDate = date.toLocaleDateString('ar-SA', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });

            html += `
                <tr>
                    <td><span class="booking-id">${booking.id}</span></td>
                    <td>${booking.parkingName}</td>
                    <td>${formattedDate}</td>
                    <td>${booking.pricePerHour} د.ج</td>
                    <td>
                        <span class="status-badge ${booking.status}">
                            ${getStatusText(booking.status)}
                        </span>
                    </td>
                    <td>
                        <div class="action-btns">
                            <button class="action-btn" title="عرض">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="action-btn" title="تعديل">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="action-btn danger" title="إلغاء">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        });

        elements.bookingsTbody.innerHTML = html;
    }

    /**
     * الحصول على نص الحالة
     */
    function getStatusText(status) {
        const texts = {
            'confirmed': 'مؤكد',
            'pending': 'قيد الانتظار',
            'cancelled': 'ملغى'
        };
        return texts[status] || status;
    }

    // ============================================
    // Filter Buttons
    // ============================================

    /**
     * إعداد أزرار التصفية
     */
    function setupFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // يمكن إضافة منطق التصفية هنا
                console.log(`Filter: ${btn.textContent}`);
            });
        });
    }

    // ============================================
    // Initialize
    // ============================================

    /**
     * تهيئة Dashboard
     */
    function init() {
        initElements();
        
        // تحديث البيانات
        updateStats();
        createBarChart();
        createDonutChart();
        updateBookingsTable();
        
        // إعداد أزرار التصفية
        setupFilters();
        
        // تحديث كل 10 ثواني
        setInterval(() => {
            updateStats();
        }, 10000);
        
        console.log('✅ Dashboard initialized');
    }

    // ============================================
    // Export
    // ============================================

    return {
        init,
        updateStats,
        updateBookingsTable
    };

})();

// ============================================
// Auto-initialize
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    Dashboard.init();
});