var slider = document.querySelector('.slider-auto');
    var sliders = document.querySelector('.sliders-auto');
    var interval = 5000;
    function autoScrollSlider() {
        slider.scrollLeft += slider.offsetWidth;
        checkEndOfScroll(slider);
    }
    function autoScrollSliders() {
        sliders.scrollLeft += sliders.offsetWidth;
        checkEndOfScroll(sliders);
    }
    function checkEndOfScroll(element) {
        if (element.scrollLeft + element.offsetWidth >= element.scrollWidth) {
            element.scrollLeft = 0;
        }
    }
    setInterval(autoScrollSlider, interval);
    setInterval(autoScrollSliders, interval);