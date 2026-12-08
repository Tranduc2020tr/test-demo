(() => {
  /* =========================================
     1. LOGO MASK REVEAL (2.5s sweep)
     ========================================= */
  const initLogoReveal = () => {
    const logoImg = document.querySelector(".logo img");
    if (!logoImg) return;

    const reveal = () => {
      requestAnimationFrame(() => logoImg.classList.add("img-loaded"));
    };

    if (logoImg.complete) {
      reveal();
    } else {
      logoImg.addEventListener("load", reveal, { once: true });
    }
  };

  /* =========================================
     2. ANNOUNCEMENT BAR COUNTDOWN
     ========================================= */
  const initCountdown = () => {
    const timers = document.querySelectorAll(".countdown .countdown-timer");
    if (timers.length < 3) return;

    let remainingSeconds = 16 * 3600 + 20 * 60 + 30;
    const pad = (num) => String(num).padStart(2, "0");

    const updateDisplay = () => {
      const hours = Math.floor(remainingSeconds / 3600);
      const minutes = Math.floor((remainingSeconds % 3600) / 60);
      const seconds = remainingSeconds % 60;

      timers[0].textContent = pad(hours);
      timers[1].textContent = pad(minutes);
      timers[2].textContent = pad(seconds);
    };

    updateDisplay();

    const interval = setInterval(() => {
      if (remainingSeconds <= 0) {
        clearInterval(interval);
        return;
      }
      remainingSeconds -= 1;
      updateDisplay();
    }, 1000);
  };

  /* =========================================
     3. HEADER: HEIGHT, MEGA MENU INTENT & SEARCH
     ========================================= */
  const initHeader = () => {
    const mainHeader = document.querySelector(".main-header");
    if (!mainHeader) return;

    const setHeight = () => {
      document.documentElement.style.setProperty(
        "--main-header-height",
        `${mainHeader.offsetHeight}px`
      );
    };
    setHeight();
    window.addEventListener("load", setHeight);
    window.addEventListener("resize", setHeight);
    document.fonts?.ready.then(setHeight);

    // Mega menu previews & Tier-3 data (cloned from Multiply theme)
    const STAR_ICON_SVG =
      '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';

    const PRODUCTS = {
      swiftAmd: {
        title: 'Swift Go 14" AI OLED Ultra-thin Laptop (AMD)',
        vendor: "Acer",
        price: "$1,399.99",
        href: "/products/swift-go-14-ai-oled-ultra-thin-laptop-amd",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/Acer-Swift-14-AI-AMD-sf14-61_t_-01_SML_928cb33b-21eb-4553-bc2e-c0235efc5164.jpg?v=1795165742&width=600",
        rating: "4.3",
        badges: [{ text: "Ultra-thin", type: "metafield" }, { text: "New", type: "new" }]
      },
      iconiaX12: {
        title: "Iconia X12 AMOLED Tablet",
        vendor: "Acer",
        price: "$580.00",
        comparePrice: "$600.00",
        href: "/products/iconia-x12-amoled-tablet",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/Iconia-X12_X12-11-01_SML_b0bd09c2-3311-44c1-a1ff-006eac1a0877.jpg?v=1795165732&width=600",
        rating: "4.3",
        badges: [{ text: "Tablet", type: "metafield" }, { text: "Sale", type: "sale" }]
      },
      nitroMonitor: {
        title: "Nitro GS272U M",
        vendor: "Acer",
        price: "$250.00",
        href: "/products/nitro-gs272u-m",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/Nitro-GS272U-M-01_SML_ace97a0d-af88-41cd-976b-f3e3a1f51120.jpg?v=1795165738&width=600",
        rating: "4.3",
        badges: [{ text: "Gaming", type: "metafield" }, { text: "Sold out", type: "unavailable" }]
      },
      nitro16: {
        title: 'Nitro AMD Ryzen™ 7 16" Gaming Laptop',
        vendor: "Acer",
        price: "$1,200.00",
        comparePrice: "$1,499.99",
        href: "/products/nitro-amd-ryzen%E2%84%A2-7-16-gaming-laptop",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/Nitro_16_AMD_AN16-41_01_4428d2db-9b86-4da9-9234-909f8c7268d4.jpg?v=1795165928&width=600",
        rating: "4.5",
        badges: [{ text: "Gaming", type: "metafield" }, { text: "Sale", type: "sale" }]
      },
      swiftQualcomm: {
        title: 'Swift Go 14" AI OLED Ultra-thin Laptop (Qualcomm)',
        vendor: "Acer",
        price: "$999.99",
        href: "/products/swift-go-14-ai-oled-ultra-thin-laptop-qualcomm",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/Swift-Go-14-AI-01_SML_744a1beb-1f49-4beb-91a1-d44ebb97f9e6.jpg?v=1795165742&width=600",
        rating: "4.3",
        badges: [{ text: "Ultra-thin", type: "metafield" }, { text: "Sold out", type: "unavailable" }]
      },
      orion7000: {
        title: "Predator Orion 7000 PC",
        vendor: "Acer",
        price: "$3,299.00",
        comparePrice: "$3,666.00",
        href: "/products/predator-orion-7000-mid-tower-gaming-desktop-pc",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/PREDATOR-ORION-7000-PO7-660-01_SML_b19be213-fd4f-4639-9abf-5a4207989839.jpg?v=1795165733&width=600",
        rating: "4.3",
        badges: [{ text: "Gaming", type: "metafield" }, { text: "Sale", type: "sale" }]
      },
      chromebox: {
        title: "Chromebox CXI5 Desktop Computer",
        vendor: "Acer",
        price: "$240.00",
        href: "/products/chromebox-cxi5",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/Acer_Chromebox_CXI5_Product-High-01_86ace4f7-91d4-4d25-b46c-4de2aff2cbda.jpg?v=1795165808&width=600",
        rating: "4.3",
        badges: [{ text: "Desktop", type: "metafield" }, { text: "New", type: "new" }]
      },
      addInOne24: {
        title: "Add-in-One 24 Intel® Core™ i5",
        vendor: "Acer",
        price: "$1,800.00",
        href: "/products/acer-add-in-one-24-intel%C2%AE-core%E2%84%A2-i5",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/Acer_Ddd_in_One_24_Product-High-01_61c1b820-e668-46f5-92c2-9eaed333ddcc.jpg?v=1795165935&width=600",
        rating: "4.3",
        badges: [{ text: "Desktop", type: "metafield" }]
      },
      cs322qk: {
        title: 'CS322QK 31.5" Monitor',
        vendor: "Acer",
        price: "$1,000.00",
        comparePrice: "$1,200.00",
        href: "/products/cs322qk-31-5-monitor",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/Acer-CS322QK-01_SML_6f196040-4d4c-4576-8f87-93051a22e6d4.jpg?v=1795165738&width=600",
        rating: "4.3",
        badges: [{ text: "Multimedia", type: "metafield" }, { text: "Sale", type: "sale" }]
      },
      predatorX45: {
        title: 'Predator X45 45" Gaming Monitor',
        vendor: "Acer",
        price: "$2,400.00",
        href: "/products/copy-of-predator-x27u-27-gaming-monitor",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/PREDATOR_X45_Product-High-01_3fd04fd6-cf8f-435e-a200-82da0a0bad8d.jpg?v=1795165938&width=600",
        rating: "4.5",
        badges: [{ text: "Gaming", type: "metafield" }]
      },
      lacie1big: {
        title: "1big Dock SSD Pro External Hard Drive",
        vendor: "LaCie",
        price: "$1,200.00",
        comparePrice: "$1,399.99",
        href: "/products/1big-dock-ssd-pro",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/lacie-1big-dock-ssd-pro-front-high-reso-3000x3000_8a24b36a-8e20-46f7-8b03-7e269efa93e0.jpg?v=1795165812&width=600",
        rating: "4.3",
        badges: [{ text: "Desktop", type: "metafield" }, { text: "Sale", type: "sale" }]
      },
      lacieCopilot: {
        title: "DJI Copilot Kit External Hard Drive",
        vendor: "LaCie",
        price: "$549.00",
        href: "/products/lacie-dji-copilot-kit",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/dji-copilot-left-hi-res-3000x3000_e0fdaa35-ab10-4701-8609-082196bc878e.jpg?v=1795165817&width=600",
        rating: "4.3",
        badges: [{ text: "Drone", type: "metafield" }]
      },
      lacieBolt3: {
        title: "Bolt3 External Hard Drive",
        vendor: "LaCie",
        price: "$899.99",
        href: "/products/lacie-bolt3",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/lacie-bolt3-hero-left-hi-res_2_550cb1c7-8788-4453-8b9c-3c5918298e5c.jpg?v=1795165816&width=600",
        rating: "4.3",
        badges: [{ text: "Desktop", type: "metafield" }, { text: "New", type: "new" }]
      },
      polarM200: {
        title: "M200 Fitness Tracker",
        vendor: "Polar",
        price: "$154.50",
        href: "/products/polar-m200-fitness-tracker",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/M200_front_yellow_85_activity_Lo_ea39299d-5a93-4e9d-be4c-4adb492baf1e.jpg?v=1795165917&width=442",
        rating: "4.5",
        badges: [{ text: "Fitness", type: "metafield" }, { text: "New", type: "new" }]
      },
      ecobeePremium: {
        title: "Smart Thermostat Premium",
        vendor: "Ecobee",
        price: "$220.00",
        comparePrice: "$249.99",
        href: "/products/smart-thermostat-premium",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/ecobee_ProductRender_SmartThermostatPremium-CAN-Front-3_3f148b55-bd7a-4274-b171-876f71b1581f.jpg?v=1795165827&width=600",
        rating: "4.3",
        badges: [{ text: "Premium", type: "metafield" }, { text: "New", type: "new" }, { text: "Sale", type: "sale" }]
      },
      haloSwing: {
        title: "Halo Swing Smart Speaker",
        vendor: "Acer",
        price: "$88.00",
        href: "/products/acer-halo-swing",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/Acer-Halo-Swing-02_082fb2ae-4401-4eaa-aa77-c41c06d6ceae.jpg?v=1795165939&width=442",
        rating: "4.5",
        badges: [{ text: "Smart Tech", type: "metafield" }, { text: "Sold out", type: "unavailable" }]
      },
      ecobeeCam: {
        title: "Smart Camera with voice control",
        vendor: "Ecobee",
        price: "$99.99",
        href: "/products/smartcamera-with-voice-control",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/ecobee_ProductRender_SmartCamera-2_c8ff7e03-b0f6-4a80-8c68-38296f3543bf.jpg?v=1795165831&width=600",
        rating: "4.3",
        badges: [{ text: "Voice control", type: "metafield" }, { text: "New", type: "new" }]
      },
      ecobeeLite: {
        title: "3 Lite Thermostat",
        vendor: "Ecobee",
        price: "$149.99",
        href: "/products/ecobee3-lite",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/ecobee_ProductRender_e3lite-CAN-5_7180a64a-fcf1-4bf4-9e21-97fb6b00c8eb.jpg?v=1795165829&width=600",
        rating: "4.3",
        badges: [{ text: "Top-rated", type: "metafield" }]
      },
      polarH7: {
        title: "H7 Heart Rate Sensor",
        vendor: "Polar",
        price: "$100.00",
        comparePrice: "$124.00",
        href: "/products/polar-h7-heart-rate-sensor",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/Red_softstrap_H7_front_Lo_e77f07f7-afba-47bb-8082-1e5160c7e4c6.jpg?v=1795165923&width=600",
        rating: "4.5",
        badges: [{ text: "Fitness", type: "metafield" }, { text: "Sale", type: "sale" }]
      },
      polarVerity: {
        title: "Verity Sense Optical Heart Rate Sensor",
        vendor: "Polar",
        price: "$86.50",
        href: "/products/polar-verity-sense-optical-heart-rate-sensor",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/Polar-Verity-Sense_sensor_logo_up_Lo_9fb7435b-8aa0-4820-965c-f21b7ed00e3b.jpg?v=1795165920&width=600",
        rating: "4.5",
        badges: [{ text: "Fitness", type: "metafield" }, { text: "Sold out", type: "unavailable" }]
      },
      polarA370: {
        title: "A370 Fitness Tracker",
        vendor: "Polar",
        price: "$120.00",
        href: "/products/polar-a370-fitness-tracker",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/A370_frontleft_ruby_Time-2_Lo_bd304a12-4c58-4a88-8404-999afbbbf590.jpg?v=1795165916&width=600",
        rating: "4.5",
        badges: [{ text: "Fitness", type: "metafield" }, { text: "New", type: "new" }]
      },
      polarM460: {
        title: "M460 GPS Bike Computer",
        vendor: "Polar",
        price: "$154.50",
        href: "/products/polar-m460-gps-bike-computer",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/M460_Front_km_Lo_d2bca853-ea20-4717-9649-dc4c067f3ed8.jpg?v=1795165914&width=600",
        rating: "4.5",
        badges: [{ text: "Sports", type: "metafield" }, { text: "Sold out", type: "unavailable" }]
      },
      polarOH1: {
        title: "OH1 Optical Heart Rate Sensor",
        vendor: "Polar",
        price: "$52.00",
        href: "/products/polar-oh1-heart-rate-sensor",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/OH1_sensor_top_Lo_dec942b3-79e8-418e-a87a-0449d24886ed.jpg?v=1795165922&width=600",
        rating: "4.5",
        badges: [{ text: "Fitness", type: "metafield" }]
      },
      dsp3200: {
        title: "DSP3200 Digital Active Loudspeakers",
        vendor: "Meridian",
        price: "$3,000.00",
        href: "/products/dsp3200-digital-active-loudspeakers",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/dsp3200-loudspeaker-on-stand_d728f8ae-062e-481d-afa0-8ce005ea052d.jpg?v=1795165800&width=600",
        rating: "4.3",
        badges: [{ text: "Premium", type: "metafield" }, { text: "New", type: "new" }]
      },
      msr2: {
        title: "MSR2 Remote",
        vendor: "Meridian",
        price: "$250.00",
        href: "/products/msr2",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/msr2-01_3f55f8fa-2dbb-4864-89c5-e9531a24f9a4.jpg?v=1795165786&width=600",
        rating: "4.3",
        badges: [{ text: "Recommended", type: "metafield" }]
      },
      g65: {
        title: "G65 Surround Controller",
        vendor: "Meridian",
        price: "$3,200.00",
        comparePrice: "$3,500.00",
        href: "/products/copy-of-861v8-reference-digital-surround-sound-controller",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/g65-3-4_2a8cdb20-068b-46f9-a408-9217ba53d5c2.jpg?v=1795165795&width=600",
        rating: "4.3",
        badges: [{ text: "Premium", type: "metafield" }, { text: "Sale", type: "sale" }]
      },
      nikon1s2: {
        title: "1 S2 Point & Shoot Camera",
        vendor: "Nikon",
        price: "$240.00",
        comparePrice: "$360.00",
        href: "/products/nikon-1-s2",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/S2_11_27.5_YW_front_dafb3fae-55bb-49db-bf28-f5146b5e6db2.jpg?v=1795165783&width=600",
        rating: "4.3",
        badges: [{ text: "Point & Shoot", type: "metafield" }, { text: "Sale", type: "sale" }]
      },
      d3500: {
        title: "D3500 DSLR Camera",
        vendor: "Nikon",
        price: "$399.00",
        href: "/products/d3500",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/D3500_AFP_18_55_VR_front34l_67e4b947-4a0a-4649-90d9-b2fc06111b53.jpg?v=1795165746&width=600",
        rating: "4.3",
        badges: [{ text: "DSLR", type: "metafield" }, { text: "New", type: "new" }]
      },
      nikon1j5: {
        title: "1 J5 Point & Shoot Camera",
        vendor: "Nikon",
        price: "$350.00",
        href: "/products/nikon-1-j5",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/J5_SL_10_30_PD_front_b6cc6fdb-e57d-4171-bec6-63eacdb0406e.jpg?v=1795165781&width=600",
        rating: "4.3",
        badges: [{ text: "Point & Shoot", type: "metafield" }]
      },
      prostaff5: {
        title: "Prostaff 5 Fieldscope 82",
        vendor: "Nikon",
        price: "$320.00",
        comparePrice: "$399.00",
        href: "/products/prostaff-5-fieldscope-82",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/PROSTAFF5_Fieldscope_82_Lo_0f134203-f3ea-4801-9e79-de763919e137.jpg?v=1795165867&width=600",
        rating: "4.3",
        badges: [{ text: "Sports", type: "metafield" }, { text: "Sale", type: "sale" }]
      },
      forestryPro: {
        title: "Forestry Pro Laser Rangefinder II",
        vendor: "Nikon",
        price: "$449.00",
        href: "/products/forestry-pro-laser-rangefinder-ii",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/Forestry_Pro_II_front_right_3P_mode_m_Lo_ce845bf6-9faa-4931-85e5-2e0616e32f71.jpg?v=1795165854&width=600",
        rating: "4.3",
        badges: [{ text: "Sports", type: "metafield" }]
      },
      aculonT11: {
        title: "Aculon T11 8-24x25 Binoculars",
        vendor: "Nikon",
        price: "$99.99",
        href: "/products/aculon-t11-8-24x25",
        img: "https://multiply-theme-demo-1-client-c5n90sd1.myshopify.com/cdn/shop/files/ACULON_T11_8-24x25_Black_Lo_41789fe3-1ca5-4053-b35b-f2650da4c7ec.jpg?v=1795165838&width=600",
        rating: "4.3",
        badges: [{ text: "Coated lenses", type: "metafield" }, { text: "New", type: "new" }]
      }
    };

    const MEGA_MENU_PREVIEWS = {
      "shop-computing": {
        tier3: [
          { text: "Laptops", href: "/collections/laptops" },
          { text: "Desktops", href: "/collections/desktops" },
          { text: "Monitors & Projectors", href: "/collections/monitors" },
          { text: "Storage", href: "/collections/storage" }
        ],
        heading: "Ultimate Power and Efficiency",
        btnText: "View all Computing",
        btnHref: "/collections/computing",
        products: [PRODUCTS.swiftAmd, PRODUCTS.iconiaX12, PRODUCTS.nitroMonitor]
      },
      "shop-smart-tech": {
        tier3: [
          { text: "Home Technology", href: "/collections/home-technology" },
          { text: "Heart Rate Sensors", href: "/collections/heart-rate-sensors" },
          { text: "Smart Watches", href: "/collections/smart-watches" },
          { text: "Fitness Trackers", href: "/collections/fitness-trackers" }
        ],
        heading: "Intelligent automation for your life",
        btnText: "View all Smart Tech",
        btnHref: "/collections/smart-tech",
        products: [PRODUCTS.polarM200, PRODUCTS.ecobeePremium, PRODUCTS.haloSwing]
      },
      "shop-home-audio": {
        tier3: [
          { text: "Loudspeakers", href: "/collections/loudspeakers" },
          { text: "Audio Accessories", href: "/collections/audio-accessories" },
          { text: "Amps", href: "/collections/amps" },
          { text: "Surround Sound", href: "/collections/surround-sound" },
          { text: "DACs & Streamers", href: "/collections/dacs-streamers" },
          { text: "Amps & Streamers", href: "/collections/amps-streamers" },
          { text: "Loudspeakers & Accessories", href: "/collections/loudspeakers-accessories" }
        ],
        heading: "Sound systems for ultimate acoustics",
        btnText: "View all Home Audio",
        btnHref: "/collections/home-audio",
        products: [PRODUCTS.dsp3200, PRODUCTS.msr2, PRODUCTS.g65]
      },
      "shop-digital-cameras": {
        tier3: [
          { text: "DSLR Cameras", href: "/collections/dslr-cameras" },
          { text: "Mirrorless Cameras", href: "/collections/mirrorless-cameras" },
          { text: "Point & Shoot", href: "/collections/point-shoot-cameras" },
          { text: "Flashes & Lenses", href: "/collections/flashes-lenses" },
          { text: "Camera Accessories", href: "/collections/accessories" }
        ],
        heading: "Exceptional resolution and speed",
        btnText: "View all Digital Cameras",
        btnHref: "/collections/digital-cameras",
        products: [PRODUCTS.nikon1s2, PRODUCTS.d3500, PRODUCTS.nikon1j5]
      },
      "shop-sport-optics": {
        tier3: [
          { text: "Binoculars", href: "/collections/binoculars" },
          { text: "Fieldmicroscopes", href: "/collections/fieldmicroscopes" },
          { text: "Fieldscopes", href: "/collections/fieldscopes" },
          { text: "Rangefinders", href: "/collections/rangefinders" }
        ],
        heading: "Specialized, high-velocity optical gear",
        btnText: "View all Sport Optics",
        btnHref: "/collections/sport-optics",
        products: [PRODUCTS.prostaff5, PRODUCTS.forestryPro, PRODUCTS.aculonT11]
      },
      "comp-laptops": {
        tier3: [
          { text: 'Swift Go 14" AI OLED', href: "/products/swift-go-14-ai-oled-ultra-thin-laptop-amd" },
          { text: 'Nitro AMD Ryzen™ 7 16"', href: "/products/nitro-amd-ryzen%E2%84%A2-7-16-gaming-laptop-1" },
          { text: 'Predator Helios 18" Gaming Laptop', href: "/products/predator-helios-18-gaming-laptop" }
        ],
        heading: "Elite performance & battery life",
        btnText: "View all Laptops",
        btnHref: "/collections/laptops",
        products: [PRODUCTS.swiftAmd, PRODUCTS.nitro16, PRODUCTS.swiftQualcomm]
      },
      "comp-desktops": {
        tier3: [
          { text: "Acer Aspire S 27", href: "/products/acer-aspire-s-27-intel%C2%AE-core%E2%84%A2-i7" },
          { text: "Acer Chromebox CXI5", href: "/products/chromebox-cxi5" },
          { text: "Predator Orion 7000", href: "/products/predator-orion-7000-mid-tower-gaming-desktop-pc" }
        ],
        heading: "High-performance & processing",
        btnText: "View all Desktops",
        btnHref: "/collections/desktops",
        products: [PRODUCTS.orion7000, PRODUCTS.chromebox, PRODUCTS.addInOne24]
      },
      "comp-monitors": {
        tier3: [
          { text: 'Predator X45 45"', href: "/products/copy-of-predator-x27u-27-gaming-monitor" },
          { text: "Vero PD2328 Projector", href: "/products/vero-pd2328-projector" },
          { text: "Nitro XV270 F5", href: "/products/nitro-xv270-f5" }
        ],
        heading: "Performance & modern aesthetics",
        btnText: "View all Monitors & Projectors",
        btnHref: "/collections/monitors",
        products: [PRODUCTS.cs322qk, PRODUCTS.predatorX45, PRODUCTS.nitroMonitor]
      },
      "comp-storage": {
        tier3: [
          { text: "Rugged BOSS SSD", href: "/products/rugged-boss-ssd" },
          { text: "LaCie DJI Copilot Kit", href: "/products/lacie-dji-copilot-kit" },
          { text: "Rugged SSD Pro", href: "/products/rugged-ssd-pro" }
        ],
        heading: "Built for rapid transfer speeds",
        btnText: "View all Storage",
        btnHref: "/collections/storage",
        products: [PRODUCTS.lacie1big, PRODUCTS.lacieCopilot, PRODUCTS.lacieBolt3]
      },
      "smart-home-tech": {
        tier3: [],
        heading: "Enhance your ambient comfort",
        btnText: "View all Home Technology",
        btnHref: "/collections/home-technology",
        products: [PRODUCTS.ecobeePremium, PRODUCTS.ecobeeCam, PRODUCTS.ecobeeLite]
      },
      "smart-sensors": {
        tier3: [],
        heading: "Flawless physiological tracking",
        btnText: "View all Heart Rate Sensors",
        btnHref: "/collections/heart-rate-sensors",
        products: [PRODUCTS.polarH7, PRODUCTS.polarVerity, PRODUCTS.polarA370]
      },
      "smart-trackers": {
        tier3: [],
        heading: "Monitor your wellness journey",
        btnText: "View all Fitness Trackers",
        btnHref: "/collections/fitness-trackers",
        products: [PRODUCTS.polarM460, PRODUCTS.polarM200, PRODUCTS.polarOH1]
      }
    };

    const escapeHtml = (str) =>
      String(str).replace(/[&<>"']/g, (ch) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch])
      );

    const buildPreviewHtml = (data) => `
      <h3 class="collection-preview__heading">${escapeHtml(data.heading)}</h3>
      <a class="btn btn--primary" href="${escapeHtml(data.btnHref)}">${escapeHtml(data.btnText)}</a>
      <div class="preview-products">
        ${data.products
          .map(
            (p) => `
          <a class="preview-product" href="${escapeHtml(p.href)}">
            <div class="preview-product__media">
              <img src="${escapeHtml(p.img)}" alt="${escapeHtml(p.title)}" loading="lazy" />
              <span class="preview-product__rating">${STAR_ICON_SVG}<span>${escapeHtml(p.rating)}</span></span>
              <div class="preview-product__badges">
                ${p.badges
                  .map(
                    (b) =>
                      `<span class="product-label product-label--${b.type}">${escapeHtml(b.text)}</span>`
                  )
                  .join("")}
              </div>
            </div>
            <div class="preview-product__detail">
              <div class="preview-product__vendor">${escapeHtml(p.vendor)}</div>
              <div class="preview-product__title">${escapeHtml(p.title)}</div>
              <div class="preview-product__price">
                <span>${escapeHtml(p.price)}</span>
                ${
                  p.comparePrice
                    ? `<s class="preview-product__compare">${escapeHtml(p.comparePrice)}</s>`
                    : ""
                }
              </div>
            </div>
          </a>`
          )
          .join("")}
      </div>`;

    const buildTier3Html = (links) =>
      `<ul class="mega-menu__tier3-links">${links
        .map((l) => `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.text)}</a></li>`)
        .join("")}</ul>`;

    const TIER3_TRANSITION_MS = 250;
    const previewTimers = new WeakMap();

    const clearPreviewTimer = (menu) => {
      const id = previewTimers.get(menu);
      if (id) {
        clearTimeout(id);
        previewTimers.delete(menu);
      }
    };

    const resetTier2Content = (menu) => {
      if (!menu) return;
      clearPreviewTimer(menu);
      menu.querySelectorAll(".mega-menu__links a.is-active").forEach((a) => {
        a.classList.remove("is-active");
      });
      const tier3Col = menu.querySelector(".mega-menu__tier3-col");
      const rightCol = menu.querySelector(".mega-menu__right");
      const previewEl = rightCol?.querySelector(".mega-menu__collection-preview");

      tier3Col?.classList.remove("mega-menu__tier3-col--showing", "mega-menu__tier3-col--transitioning");
      if (tier3Col) tier3Col.innerHTML = "";
      rightCol?.classList.remove("mega-menu__right--showing-preview", "mega-menu__right--transitioning");
      if (previewEl) previewEl.innerHTML = "";
    };

    const showTier2Preview = (menu, link, data) => {
      clearPreviewTimer(menu);
      menu.querySelectorAll(".mega-menu__links a").forEach((a) => {
        a.classList.toggle("is-active", a === link);
      });

      const tier3Col = menu.querySelector(".mega-menu__tier3-col");
      const rightCol = menu.querySelector(".mega-menu__right");
      const previewEl = rightCol?.querySelector(".mega-menu__collection-preview");
      if (!rightCol || !previewEl) return;

      const swapContent = () => {
        if (tier3Col) {
          if (data.tier3.length) {
            tier3Col.innerHTML = buildTier3Html(data.tier3);
            tier3Col.classList.remove("mega-menu__tier3-col--transitioning");
            tier3Col.classList.add("mega-menu__tier3-col--showing");
          } else {
            tier3Col.innerHTML = "";
            tier3Col.classList.remove("mega-menu__tier3-col--showing", "mega-menu__tier3-col--transitioning");
          }
        }
        previewEl.innerHTML = buildPreviewHtml(data);
        rightCol.classList.remove("mega-menu__right--transitioning");
        rightCol.classList.add("mega-menu__right--showing-preview");
      };

      const isAlreadyShowing =
        rightCol.classList.contains("mega-menu__right--showing-preview") ||
        tier3Col?.classList.contains("mega-menu__tier3-col--showing");

      if (!isAlreadyShowing) {
        tier3Col?.classList.add("mega-menu__tier3-col--transitioning");
        rightCol.classList.add("mega-menu__right--transitioning");
        const id = setTimeout(swapContent, 60);
        previewTimers.set(menu, id);
      } else {
        tier3Col?.classList.add("mega-menu__tier3-col--transitioning");
        rightCol.classList.add("mega-menu__right--transitioning");
        const id = setTimeout(swapContent, TIER3_TRANSITION_MS);
        previewTimers.set(menu, id);
      }
    };

    // Mega menu hover intent (matches Multiply main-header.js delays)
    const navItems = [...mainHeader.querySelectorAll(".main-navigation > li")];
    const closeTimeouts = new Map();
    let pendingHoverTimeout = null;
    const HOVER_SWITCH_DELAY = 200;
    const CLOSE_DELAY = 300;

    const closeMenu = (menu) => {
      menu?.classList.remove("mega-menu--open");
      resetTier2Content(menu);
    };

    const closeAllMenus = (exceptMenu = null) => {
      navItems.forEach((li) => {
        const menu = li.querySelector(".mega-menu");
        if (menu && menu !== exceptMenu) {
          const t = closeTimeouts.get(menu);
          if (t) {
            clearTimeout(t);
            closeTimeouts.delete(menu);
          }
          closeMenu(menu);
        }
      });
    };

    // Search drawer toggle
    const searchBtn = mainHeader.querySelector(".search-toggle-btn");
    const searchDrawer = mainHeader.querySelector(".store-search");
    const searchInput = searchDrawer?.querySelector(".store-search__input");
    const searchClose = searchDrawer?.querySelector(".store-search__close");

    const toggleSearch = (forceState = null) => {
      if (!searchDrawer || !searchBtn) return;
      const isOpen =
        forceState !== null
          ? forceState
          : !searchDrawer.classList.contains("store-search--open");

      if (isOpen) closeAllMenus();
      searchDrawer.classList.toggle("store-search--open", isOpen);
      searchBtn.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) {
        setTimeout(() => searchInput?.focus(), 50);
      }
    };

    navItems.forEach((li) => {
      const menu = li.querySelector(".mega-menu");
      if (!menu) return;

      li.addEventListener("mouseenter", () => {
        if (searchDrawer?.classList.contains("store-search--open")) {
          toggleSearch(false);
        }

        if (menu.classList.contains("mega-menu--open")) {
          const t = closeTimeouts.get(menu);
          if (t) {
            clearTimeout(t);
            closeTimeouts.delete(menu);
          }
          return;
        }

        clearTimeout(pendingHoverTimeout);
        const anyOpen = navItems.some(
          (other) =>
            other !== li &&
            other.querySelector(".mega-menu--open")
        );

        if (anyOpen) {
          pendingHoverTimeout = setTimeout(() => {
            closeAllMenus(menu);
            menu.classList.add("mega-menu--open");
          }, HOVER_SWITCH_DELAY);
        } else {
          closeAllMenus(menu);
          menu.classList.add("mega-menu--open");
        }
      });

      li.addEventListener("mouseleave", () => {
        clearTimeout(pendingHoverTimeout);
        const t = setTimeout(() => {
          closeMenu(menu);
          closeTimeouts.delete(menu);
        }, CLOSE_DELAY);
        closeTimeouts.set(menu, t);
      });

      const tier2ResetTimers = new WeakMap();
      menu.querySelectorAll(".mega-menu__links a[data-preview]").forEach((link) => {
        link.addEventListener("mouseenter", () => {
          const resetTimer = tier2ResetTimers.get(menu);
          if (resetTimer) {
            clearTimeout(resetTimer);
            tier2ResetTimers.delete(menu);
          }
          const data = MEGA_MENU_PREVIEWS[link.dataset.preview];
          if (data && !link.classList.contains("is-active")) {
            showTier2Preview(menu, link, data);
          }
        });
      });

      menu.addEventListener("mouseleave", () => {
        const resetTimer = setTimeout(() => {
          if (!menu.matches(":hover")) resetTier2Content(menu);
          tier2ResetTimers.delete(menu);
        }, CLOSE_DELAY);
        tier2ResetTimers.set(menu, resetTimer);
      });
    });

    searchBtn?.addEventListener("click", () => toggleSearch());
    searchClose?.addEventListener("click", () => {
      toggleSearch(false);
      searchBtn?.focus();
    });

    // Close overlays on Escape or outside click
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllMenus();
        toggleSearch(false);
      }
    });

    document.addEventListener("click", (e) => {
      if (!mainHeader.contains(e.target)) {
        closeAllMenus();
        toggleSearch(false);
      }
    });
  };

  /* =========================================
     4. HERO SLIDESHOW (MOVE WIPE + SMART AUTOPLAY)
     ========================================= */
  const initSlideshow = () => {
    const slideshow = document.querySelector(".slideshow");
    if (!slideshow) return;

    const slidesContainer = slideshow.querySelector(".slideshow__slides");
    const slides = [...slideshow.querySelectorAll(".slideshow__slide")];
    const countEl = slideshow.querySelector(".slideshow__control-count");
    const prevBtn = slideshow.querySelector(".slideshow__previous");
    const nextBtn = slideshow.querySelector(".slideshow__next");
    const pauseBtn = slideshow.querySelector(".slideshow__pause");
    const speed = Number(slideshow.dataset.autoplaySpeed) || 6000;

    let current = 0;
    let manuallyPaused = false;
    let hasAttention = false;
    let timer = null;
    let wheelLocked = false;
    let cleanupTimer = null;

    const syncAccessibility = () => {
      slides.forEach((slide, idx) => {
        const active = idx === current;
        slide.setAttribute("aria-hidden", String(!active));
        slide.toggleAttribute("inert", !active);
      });
    };

    const scheduleNext = () => {
      clearTimeout(timer);
      if (!manuallyPaused && !hasAttention && !document.hidden) {
        timer = setTimeout(() => goTo(current + 1, "next"), speed);
      }
    };

    const goTo = (nextIndex, direction = null) => {
      const target = (nextIndex + slides.length) % slides.length;
      if (target === current) return;

      const prevSlide = slides[current];
      const nextSlide = slides[target];
      const isBack =
        direction === "prev" || (direction === null && target < current);

      slides.forEach((s) => s.classList.remove("is-previous"));
      clearTimeout(cleanupTimer);

      slideshow.classList.toggle("slideshow--animation-previous", isBack);
      prevSlide.classList.remove("is-active");
      prevSlide.classList.add("is-previous");
      nextSlide.classList.add("is-active");

      current = target;
      if (countEl) {
        countEl.textContent = `${current + 1} of ${slides.length}`;
      }
      syncAccessibility();

      const clearPrevious = () => {
        prevSlide.classList.remove("is-previous");
        slideshow.classList.remove("slideshow--animation-previous");
      };
      prevSlide.addEventListener("animationend", clearPrevious, { once: true });
      cleanupTimer = setTimeout(clearPrevious, 800);

      scheduleNext();
    };

    prevBtn?.addEventListener("click", () => goTo(current - 1, "prev"));
    nextBtn?.addEventListener("click", () => goTo(current + 1, "next"));

    pauseBtn?.addEventListener("click", () => {
      manuallyPaused = !manuallyPaused;
      slideshow.classList.toggle("is-paused", manuallyPaused);
      pauseBtn.setAttribute("aria-pressed", String(manuallyPaused));
      pauseBtn.setAttribute("aria-label", manuallyPaused ? "Play" : "Pause");
      scheduleNext();
    });

    // Pause timer while hovering/focusing inside slideshow (has-attention)
    slideshow.addEventListener("mouseenter", () => {
      hasAttention = true;
      clearTimeout(timer);
    });
    slideshow.addEventListener("mouseleave", () => {
      hasAttention = false;
      scheduleNext();
    });
    slideshow.addEventListener("focusin", () => {
      hasAttention = true;
      clearTimeout(timer);
    });
    slideshow.addEventListener("focusout", (e) => {
      if (!slideshow.contains(e.relatedTarget)) {
        hasAttention = false;
        scheduleNext();
      }
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        clearTimeout(timer);
      } else {
        scheduleNext();
      }
    });

    // Trackpad horizontal wheel navigation
    slidesContainer?.addEventListener(
      "wheel",
      (e) => {
        if (Math.abs(e.deltaX) <= 20) return;
        e.preventDefault();
        if (wheelLocked) return;
        wheelLocked = true;
        goTo(e.deltaX > 0 ? current + 1 : current - 1, e.deltaX > 0 ? "next" : "prev");
        setTimeout(() => {
          wheelLocked = false;
        }, 800);
      },
      { passive: false }
    );

    // Keyboard arrows (skip when typing inside search input)
    document.addEventListener("keydown", (e) => {
      if (e.target.closest("input, textarea, select")) return;
      if (e.key === "ArrowLeft") goTo(current - 1, "prev");
      if (e.key === "ArrowRight") goTo(current + 1, "next");
    });

    // Touch swipe (80px threshold)
    let touchStartX = 0;
    slidesContainer?.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    slidesContainer?.addEventListener(
      "touchend",
      (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 80) {
          goTo(diff < 0 ? current + 1 : current - 1, diff < 0 ? "next" : "prev");
        }
      },
      { passive: true }
    );

    syncAccessibility();
    scheduleNext();
  };

  initLogoReveal();
  initCountdown();
  initHeader();
  initSlideshow();
})();
