        // Navigation functionality
        function showSection(sectionId) {
            // Hide all sections
            const sections = document.querySelectorAll('.section');
            sections.forEach(section => section.classList.add('hidden'));
            
            // Show selected section
            document.getElementById(sectionId).classList.remove('hidden');
            
            // Update active nav item
            const navItems = document.querySelectorAll('.nav-item');
            navItems.forEach(item => item.classList.remove('active'));
            event.target.classList.add('active');
            
            // Initialize charts when showing dashboard or reports
            if (sectionId === 'dashboard') {
                setTimeout(initDashboardChart, 100);
            } else if (sectionId === 'reports') {
                setTimeout(initReportsCharts, 100);
            }
        }

        // Initialize dashboard chart
        function initDashboardChart() {
            const ctx = document.getElementById('occupancyChart');
            if (ctx && !ctx.chartInstance) {
                ctx.chartInstance = new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
                        datasets: [{
                            label: 'معدل الإشغال %',
                            data: [65, 72, 68, 75, 82, 88, 95],
                            borderColor: '#667eea',
                            backgroundColor: 'rgba(102, 126, 234, 0.1)',
                            tension: 0.4,
                            fill: true
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                display: false
                            }
                        },
                        scales: {
                            y: {
                                beginAtZero: true,
                                max: 100
                            }
                        }
                    }
                });
            }
        }

        // Initialize reports charts
        function initReportsCharts() {
            // Revenue Chart
            const revenueCtx = document.getElementById('revenueChart');
            if (revenueCtx && !revenueCtx.chartInstance) {
                revenueCtx.chartInstance = new Chart(revenueCtx, {
                    type: 'bar',
                    data: {
                        labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
                        datasets: [{
                            label: 'الإيرادات (ألف ريال)',
                            data: [420, 385, 461, 523, 485, 512],
                            backgroundColor: 'rgba(102, 126, 234, 0.8)',
                            borderColor: '#667eea',
                            borderWidth: 1
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                display: false
                            }
                        }
                    }
                });
            }

            // Room Type Chart
            const roomTypeCtx = document.getElementById('roomTypeChart');
            if (roomTypeCtx && !roomTypeCtx.chartInstance) {
                roomTypeCtx.chartInstance = new Chart(roomTypeCtx, {
                    type: 'doughnut',
                    data: {
                        labels: ['غرف عادية', 'غرف مزدوجة', 'أجنحة', 'أجنحة ملكية'],
                        datasets: [{
                            data: [45, 30, 20, 5],
                            backgroundColor: [
                                '#667eea',
                                '#764ba2',
                                '#f093fb',
                                '#f5576c'
                            ]
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false
                    }
                });
            }
        }

        // Initialize dashboard chart on page load
        document.addEventListener('DOMContentLoaded', function() {
            initDashboardChart();
        });