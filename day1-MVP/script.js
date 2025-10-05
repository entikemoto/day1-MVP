// DOM読み込み完了後に実行
document.addEventListener('DOMContentLoaded', function() {
    
    // ヘッダーのスクロール効果
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    // スクロール時のヘッダー効果
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // ハンバーガーメニューの切り替え
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // メニューリンククリック時にメニューを閉じる
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
    
    // スムーズスクロール
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // FAQアコーディオン
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', function() {
            // 他のFAQアイテムを閉じる
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // 現在のアイテムを切り替え
            item.classList.toggle('active');
        });
    });
    
    // フォーム送信処理
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // フォームデータを取得
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // バリデーション
        if (!data.name || !data.email || !data.plan || !data.date || !data.theme || !data.tool) {
            showMessage('すべての必須項目を入力してください。', 'error');
            return;
        }
        
        // メールアドレスの形式チェック
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showMessage('正しいメールアドレスを入力してください。', 'error');
            return;
        }
        
        // 送信処理（実際の実装ではサーバーに送信）
        showMessage('お申し込みありがとうございます。自動返信メールをお送りしました（届かない場合は迷惑メールをご確認ください）。', 'success');
        
        // フォームをリセット
        contactForm.reset();
    });
    
    // メッセージ表示関数
    function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        // 3秒後にメッセージを非表示
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
    
    // スクロール時のアニメーション
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // アニメーション対象要素を監視
    const animateElements = document.querySelectorAll('.benefit-item, .challenge-item, .flow-item, .testimonial-card, .pricing-card, .schedule-card');
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
    
    // 料金プランのホバー効果
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('recommended')) {
                this.style.transform = 'translateY(0) scale(1)';
            } else {
                this.style.transform = 'scale(1.05)';
            }
        });
    });
    
    // ナビゲーションのアクティブ状態
    const sections = document.querySelectorAll('section[id]');
    const navLinksArray = Array.from(navLinks);
    
    function updateActiveNav() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - header.offsetHeight - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        
        navLinksArray.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    
    // ページ読み込み時のアニメーション
    window.addEventListener('load', function() {
        document.body.style.opacity = '1';
    });
    
    // 初期状態でbodyを非表示
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    // モバイルでのタッチイベント最適化
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    }
    
    // パフォーマンス最適化：スクロールイベントのthrottle
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(function() {
            updateActiveNav();
        }, 10);
    });
    
    // キーボードナビゲーション対応
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
    
    // フォーカス管理
    const focusableElements = document.querySelectorAll('a, button, input, select, textarea');
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #2b6cb0';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
    
    // ローディング状態の管理
    const loadingElements = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-submit');
    loadingElements.forEach(button => {
        button.addEventListener('click', function() {
            if (this.classList.contains('btn-submit')) {
                this.style.opacity = '0.7';
                this.textContent = '送信中...';
            }
        });
    });
    
    // エラーハンドリング
    window.addEventListener('error', function(e) {
        console.error('JavaScript Error:', e.error);
    });
    
    // コンソールログ（開発用）
    console.log('Vibe Coding LP loaded successfully!');
    console.log('Features: Smooth scrolling, FAQ accordion, Form validation, Responsive design');
    
});






