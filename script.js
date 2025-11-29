// 轮播图功能
    document.addEventListener('DOMContentLoaded', function() {
      const banner = document.querySelector('.banner');
      const picContainer = banner.querySelector('.pic-container');
      const pic = banner.querySelector('.pic');
      const indicators = banner.querySelectorAll('ol li');
      const prevBtn = banner.querySelector('.prev');
      const nextBtn = banner.querySelector('.next');
      
      let currentIndex = 0;
      const totalSlides = pic.children.length;
      let slideInterval;
      
      // 更新轮播图位置
      function updateSlide() {
        pic.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // 更新指示器状态
        indicators.forEach((indicator, index) => {
          if (index === currentIndex) {
            indicator.classList.add('active');
          } else {
            indicator.classList.remove('active');
          }
        });
      }
      
      // 下一张图片
      function nextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateSlide();
      }
      
      // 上一张图片
      function prevSlide() {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateSlide();
      }
      
      // 开始自动轮播
      function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 6000); // 6秒切换一次
      }
      
      // 停止自动轮播
      function stopAutoSlide() {
        clearInterval(slideInterval);
      }
      
      // 初始化轮播图
      function initCarousel() {
        // 设置初始位置
        updateSlide();
        
        // 开始自动轮播
        startAutoSlide();
        
        // 添加事件监听器
        prevBtn.addEventListener('click', () => {
          stopAutoSlide();
          prevSlide();
          startAutoSlide();
        });
        
        nextBtn.addEventListener('click', () => {
          stopAutoSlide();
          nextSlide();
          startAutoSlide();
        });
        
        // 鼠标悬停时暂停轮播
        picContainer.addEventListener('mouseenter', stopAutoSlide);
        picContainer.addEventListener('mouseleave', startAutoSlide);
        
        // 指示器点击事件
        indicators.forEach((indicator, index) => {
          indicator.addEventListener('click', () => {
            stopAutoSlide();
            currentIndex = index;
            updateSlide();
            startAutoSlide();
          });
        });
      }
      
      // 初始化轮播图
      initCarousel();
      
      // 为所有带有data-page属性的元素添加点击事件
      const pageElements = document.querySelectorAll('[data-page]');
      
      pageElements.forEach(element => {
        element.addEventListener('click', function(e) {
          e.preventDefault(); // 阻止默认链接行为
          
          // 瞬间返回顶部
          window.scrollTo({
            top: 0,
            behavior: 'instant' // 使用 instant 确保瞬间返回顶部
          });
        });
      });
    });
