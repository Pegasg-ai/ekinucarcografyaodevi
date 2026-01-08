// ===== SLIDE NAVIGATION =====
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.nav-dot');
    const progressBar = document.querySelector('.progress-bar');
    const currentSlideEl = document.getElementById('currentSlide');
    const totalSlidesEl = document.getElementById('totalSlides');
    
    totalSlidesEl.textContent = slides.length;
    
    // Update progress and active dot
    function updateProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        progressBar.style.setProperty('--progress', progress + '%');
        progressBar.innerHTML = `<style>.progress-bar::after { width: ${progress}% !important; }</style>`;
        
        // Find current slide
        let currentIndex = 0;
        slides.forEach((slide, index) => {
            const rect = slide.getBoundingClientRect();
            if (rect.top <= window.innerHeight / 2) {
                currentIndex = index;
            }
        });
        
        currentSlideEl.textContent = currentIndex + 1;
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    window.addEventListener('scroll', updateProgress);
    updateProgress();
    
    // Dot click navigation
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const slideIndex = parseInt(dot.dataset.slide);
            slides[slideIndex].scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        let currentIndex = 0;
        slides.forEach((slide, index) => {
            const rect = slide.getBoundingClientRect();
            if (rect.top <= window.innerHeight / 2) {
                currentIndex = index;
            }
        });
        
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            if (currentIndex < slides.length - 1) {
                slides[currentIndex + 1].scrollIntoView({ behavior: 'smooth' });
            }
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            if (currentIndex > 0) {
                slides[currentIndex - 1].scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
    
    // ===== LEAFLET MAP =====
    if (document.getElementById('map')) {
        const map = L.map('map').setView([38.5333, 26.8833], 11);
        
        // Satellite imagery
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: 'Esri'
        }).addTo(map);
        
        // Delta marker
        const deltaIcon = L.divIcon({
            html: '<div style="background:#38ef7d;width:20px;height:20px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 10px rgba(0,0,0,0.5);"></div>',
            iconSize: [20, 20],
            className: 'custom-marker'
        });
        
        L.marker([38.5333, 26.8833], { icon: deltaIcon }).addTo(map)
            .bindPopup('<strong>Gediz Deltası</strong><br>İzmir Kuş Cenneti<br>RAMSAR Sulak Alanı');
        
        // Delta polygon
        const deltaPolygon = L.polygon([
            [38.58, 26.75], [38.60, 26.95], [38.52, 27.02],
            [38.47, 26.95], [38.45, 26.82], [38.50, 26.73]
        ], {
            color: '#38ef7d',
            fillColor: '#38ef7d',
            fillOpacity: 0.15,
            weight: 2
        }).addTo(map);
        
        // River line
        const riverLine = L.polyline([
            [38.90, 27.50], [38.75, 27.20], [38.60, 26.95], [38.53, 26.88]
        ], {
            color: '#3b82f6',
            weight: 3,
            opacity: 0.7,
            dashArray: '10, 5'
        }).addTo(map);
        
        // Legend
        const legend = L.control({ position: 'bottomleft' });
        legend.onAdd = function() {
            const div = L.DomUtil.create('div', 'map-legend-leaflet');
            div.innerHTML = `
                <div style="background:rgba(0,0,0,0.8);padding:10px;border-radius:8px;color:#fff;font-size:12px;">
                    <div style="margin-bottom:5px;"><span style="display:inline-block;width:12px;height:12px;background:#38ef7d;border-radius:2px;margin-right:8px;"></span>Delta Ovası</div>
                    <div style="margin-bottom:5px;"><span style="display:inline-block;width:12px;height:12px;background:#3b82f6;border-radius:2px;margin-right:8px;"></span>Gediz Nehri</div>
                    <div><span style="display:inline-block;width:12px;height:12px;background:#38ef7d;border-radius:50%;margin-right:8px;"></span>Konum</div>
                </div>
            `;
            return div;
        };
        legend.addTo(map);
    }
    
    // ===== SCROLL ANIMATIONS =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Animate elements on scroll
    document.querySelectorAll('.process-step, .detail-card, .importance-card, .future-item, .conclusion-point').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `all 0.5s ease ${index * 0.1}s`;
        observer.observe(el);
    });
    
    // ===== PRINT STYLES =====
    window.addEventListener('beforeprint', () => {
        document.querySelectorAll('.slide').forEach(slide => {
            slide.style.minHeight = 'auto';
            slide.style.pageBreakAfter = 'always';
        });
    });
});
