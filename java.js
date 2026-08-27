document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // LOADING SCREEN FADEOUT & HERO ENTRY ANIMATION
    // ==========================================
    const loadingScreen = document.getElementById('loading-screen');
    const heroSection = document.getElementById('hero');

    const triggerHeroEntry = () => {
        if (heroSection) {
            heroSection.classList.add('hero-active');
        }
    };

    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
                triggerHeroEntry();
            }, 500); // 500ms for loading screen fadeout
        }, 3000); // 3 seconds delay for loading screen
    } else {
        triggerHeroEntry();
    }

    // ==========================================
    // NAVBAR & SCROLL PROGRESS BAR
    // ==========================================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-link');
    const progressBar = document.getElementById('scroll-progress');

    const handleScroll = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Update navbar scrolled state
        if (scrollTop > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update scroll progress bar
        if (progressBar && docHeight > 0) {
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    // Mobile menu toggle
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close mobile drawer when a navigation link is clicked
        links.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // Active link highlighting based on section visibility
    const sections = document.querySelectorAll('#hero, #intro, #stats, #web, #edit, #contact');

    const updateActiveNav = () => {
        let currentSectionId = 'hero';
        const scrollPosition = window.scrollY + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSectionId) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();

    // ==========================================
    // HERO AUTO-TYPING EFFECT
    // ==========================================
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const fullText = "Student Developer & Designer";
        typingElement.innerText = "";
        let charIndex = 0;

        const typeChar = () => {
            if (charIndex < fullText.length) {
                typingElement.innerText += fullText.charAt(charIndex);
                charIndex++;
                setTimeout(typeChar, 80);
            }
        };

        // Start typing after 3s loading screen finishes and hero elements slide in
        setTimeout(typeChar, 3600);
    }

    // ==========================================
    // ANIMATED STAT COUNTERS
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    let statsAnimated = false;

    const animateCounters = () => {
        statNumbers.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const accent = counter.querySelector('.stat-accent');
            const accentText = accent ? accent.outerHTML : '';
            
            let count = 0;
            const speed = target > 50 ? 25 : 100;
            const increment = Math.ceil(target / (1000 / speed));

            const updateCount = () => {
                count += increment;
                if (count < target) {
                    counter.innerHTML = count + accentText;
                    setTimeout(updateCount, speed);
                } else {
                    counter.innerHTML = target + accentText;
                }
            };

            updateCount();
        });
    };

    // Trigger counters on scroll into view
    const statsSection = document.getElementById('stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !statsAnimated) {
                    statsAnimated = true;
                    animateCounters();
                }
            });
        }, { threshold: 0.3 });

        statsObserver.observe(statsSection);
    }

    // ==========================================
    // WEB SHOWCASE THUMBNAIL SWITCHER
    // ==========================================
    const webThumbs = document.querySelectorAll('.web-thumb');
    const mainWebPreview = document.getElementById('main-web-preview');

    webThumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            webThumbs.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            
            const newSrc = thumb.getAttribute('data-full');
            if (mainWebPreview && newSrc) {
                mainWebPreview.style.opacity = '0.3';
                setTimeout(() => {
                    mainWebPreview.src = newSrc;
                    mainWebPreview.alt = thumb.alt || 'Web Showcase';
                    mainWebPreview.style.opacity = '1';
                }, 150);
            }
        });
    });

    // ==========================================
    // LIGHTBOX IMAGE MODAL PREVIEW
    // ==========================================
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-img');
    const modalCaption = document.getElementById('modal-caption');
    const closeModal = document.querySelector('.modal-close');
    const triggers = document.querySelectorAll('.lightbox-trigger');

    triggers.forEach(img => {
        img.addEventListener('click', () => {
            if (modal && modalImg) {
                modal.style.display = 'block';
                modalImg.src = img.src;
                if (modalCaption) {
                    modalCaption.innerText = img.alt || 'Design Preview';
                }
            }
        });
    });

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            if (modal) modal.style.display = 'none';
        });
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.style.display === 'block') {
                modal.style.display = 'none';
            }
        });
    }

    // ==========================================
    // DYNAMIC CV DOWNLOAD HANDLER
    // ==========================================
    const downloadCvBtn = document.getElementById('download-cv-btn');
    if (downloadCvBtn) {
        downloadCvBtn.addEventListener('click', () => {
            const cvContent = `=====================================================
MUHAMMAD ALFAN NAJAH ROSYADI - CURRICULUM VITAE
Student Full-Stack Developer & Designer
=====================================================

ABOUT ME:
My name is Muhammad Alfan Najah Rosyadi (Alfan). I am a 17-year-old student developer at Averroes Digital Islamic School in Surabaya. I am passionate about full-stack web development and creative graphic design.

CONTACT INFORMATION:
- Email: alfanajah1927@gmail.com
- Phone / WhatsApp: +62 813-3496-5841
- Location: Surabaya, East Java, Indonesia
- Education: Averroes Digital Islamic School

SKILLS:
- Frontend: HTML5, CSS3, JavaScript (ES6+), Responsive Web Design
- Backend: PHP, MySQL Database Management
- Graphic Design: Adobe Photoshop, Canva, Corel Draw

KEY PROJECTS:
1. Smart & Responsive Bakery Landing Page
   - Marketing-ready responsive web application with product slider, catalog, and interactive order UI.
2. Creative Graphic Design Portfolio
   - Commercial posters, typography art, product branding, and digital illustrations.

EXPERIENCE & STATS:
- 3+ Years of Experience in Coding & Design
- 10+ Projects Deployed
- 98% Server Uptime & High Reliability

=====================================================
Thank you for reviewing my CV!
`;

            const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'CV_Muhammad_Alfan_Najah_Rosyadi.txt';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            alert('📥 CV Downloaded Successfully!');
        });
    }

    // ==========================================
    // REAL EMAIL CONTACT FORM SUBMISSION HANDLER
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('btn-submit-contact');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const originalBtnText = submitBtn ? submitBtn.innerHTML : '';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span>SENDING MESSAGE... ⏳</span>';
            }

            const formData = new FormData(contactForm);

            fetch('https://formsubmit.co/ajax/dc7794fa6275c7e28cf87def95d308ca', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(Object.fromEntries(formData))
            })
            .then(response => response.json())
            .then(data => {
                const name = document.getElementById('form-name')?.value || 'Pengunjung';
                alert(`🚀 Terima kasih ${name}! Pesan Anda telah BISA & BERHASIL terkirim langsung ke email alfanajah1927@gmail.com! Alfan akan segera membalasnya.`);
                contactForm.reset();
            })
            .catch(error => {
                // Fallback standard submit if AJAX fetch encounters network issue
                contactForm.submit();
            })
            .finally(() => {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                }
            });
        });
    }

    // ==========================================
    // INTERACTIVE MOUSE SPARKLE TRAIL
    // ==========================================
    let lastSparkleTime = 0;
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastSparkleTime > 50) { // Throttle particle creation
            lastSparkleTime = now;
            const sparkle = document.createElement('div');
            sparkle.className = 'pixel-sparkle';
            sparkle.style.left = e.clientX + 'px';
            sparkle.style.top = e.clientY + 'px';
            document.body.appendChild(sparkle);

            setTimeout(() => {
                sparkle.remove();
            }, 750);
        }
    });

    // ==========================================
    // LIVE CLOCK UPDATER
    // ==========================================
    const clockElement = document.getElementById('live-clock');
    const updateClock = () => {
        if (clockElement) {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const mins = String(now.getMinutes()).padStart(2, '0');
            const secs = String(now.getSeconds()).padStart(2, '0');
            clockElement.innerText = `⏰ ${hours}:${mins}:${secs}`;
        }
    };
    setInterval(updateClock, 1000);
    updateClock();

    // ==========================================
    // CYBER NEON THEME SWITCHER
    // ==========================================
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('theme-cyber');
            if (document.body.classList.contains('theme-cyber')) {
                themeBtn.innerText = '🎨 CLASSIC';
            } else {
                themeBtn.innerText = '🎨 CYBER';
            }
        });
    }

    // ==========================================
    // RETRO 8-BIT AUDIO SYNTHESIZER CLICK SOUND
    // ==========================================
    let audioCtx = null;
    let sfxEnabled = true;

    const soundBtn = document.getElementById('sound-toggle');
    if (soundBtn) {
        soundBtn.addEventListener('click', () => {
            sfxEnabled = !sfxEnabled;
            soundBtn.innerText = sfxEnabled ? '🔊 SFX' : '🔇 MUTE';
        });
    }

    const playRetroClick = () => {
        if (!sfxEnabled) return;
        try {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }

            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = 'square';
            osc.frequency.setValueAtTime(440, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.08);

            gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start();
            osc.stop(audioCtx.currentTime + 0.08);
        } catch (err) {
            // Audio Context disabled
        }
    };

    // Attach retro click sound to interactive elements
    const interactiveElements = document.querySelectorAll('button, a, .skill-chip, .web-thumb, .foto-edit-square, .foto-edit-portrait');
    interactiveElements.forEach(el => {
        el.addEventListener('click', () => {
            playRetroClick();
        });
    });

    // ==========================================
    // 3-GAME RETRO ARCADE HUB ENGINE
    // ==========================================
    const gameLaunchBtn = document.getElementById('game-launch-btn');
    const gameModal = document.getElementById('game-modal');
    const gameCloseBtn = document.querySelector('.game-close');
    const startGameBtn = document.getElementById('start-game-btn');
    const scoreEl = document.getElementById('game-score');
    const highscoreEl = document.getElementById('game-highscore');
    const timerEl = document.getElementById('game-timer');
    const timerBox = document.getElementById('timer-box');
    const tabBtns = document.querySelectorAll('.game-tab-btn');
    const skinOpts = document.querySelectorAll('.skin-opt');

    // Catcher Game Elements
    const canvasCatcher = document.getElementById('game-canvas-catcher');
    const controlsCatcher = document.getElementById('game-controls-catcher');
    const legendCatcher = document.getElementById('game-legend-catcher');
    const playerEl = document.getElementById('game-player');
    const itemEl = document.getElementById('game-item');
    const comboEl = document.getElementById('game-combo');
    const btnLeft = document.getElementById('btn-left');
    const btnRight = document.getElementById('btn-right');

    // Runner Game Elements
    const canvasRunner = document.getElementById('game-canvas-runner');
    const controlsRunner = document.getElementById('game-controls-runner');
    const runnerPlayer = document.getElementById('runner-player');
    const runnerObstacle = document.getElementById('runner-obstacle');
    const btnJump = document.getElementById('btn-jump');

    // Shooter Game Elements
    const canvasShooter = document.getElementById('game-canvas-shooter');
    const controlsShooter = document.getElementById('game-controls-shooter');
    const shooterPlayer = document.getElementById('shooter-player');
    const shooterBullet = document.getElementById('shooter-bullet');
    const shooterEnemy = document.getElementById('shooter-enemy');
    const btnShootLeft = document.getElementById('btn-shoot-left');
    const btnShootRight = document.getElementById('btn-shoot-right');
    const btnShootFire = document.getElementById('btn-shoot-fire');

    let activeGameMode = 'catcher'; // 'catcher', 'runner', 'shooter'
    let selectedSkin = '👾';
    let isPlaying = false;
    let gameLoopInterval = null;
    let timerInterval = null;

    // Game 1 State
    let playerX = 50;
    let itemX = 50;
    let itemY = 10;
    let itemType = '⭐';
    let catcherScore = 0;
    let catcherHighscore = parseInt(localStorage.getItem('pixel_catcher_highscore') || '0', 10);
    let timeLeft = 30;
    let comboStreak = 0;

    // Game 2 State
    let runnerScore = 0;
    let runnerHighscore = parseInt(localStorage.getItem('pixel_runner_highscore') || '0', 10);
    let isJumping = false;
    let obstacleX = 420;
    let runnerSpeed = 9;

    // Game 3 State
    let shooterScore = 0;
    let shooterHighscore = parseInt(localStorage.getItem('pixel_shooter_highscore') || '0', 10);
    let shooterX = 50; // percentage
    let bulletY = 45;
    let bulletX = 50;
    let bulletActive = false;
    let enemyX = 50;
    let enemyY = 10;
    let enemyDir = 1;

    const updateHighscoreDisplay = () => {
        let currentHigh = catcherHighscore;
        if (activeGameMode === 'runner') currentHigh = runnerHighscore;
        if (activeGameMode === 'shooter') currentHigh = shooterHighscore;
        if (highscoreEl) highscoreEl.innerText = currentHigh;
        if (scoreEl) scoreEl.innerText = 0;
    };

    const updatePlayerSkins = () => {
        if (playerEl) playerEl.innerText = selectedSkin;
        if (runnerPlayer) runnerPlayer.innerText = selectedSkin;
        if (shooterPlayer) shooterPlayer.innerText = selectedSkin === '👾' ? '🚀' : selectedSkin;
    };

    updateHighscoreDisplay();
    updatePlayerSkins();

    // Skin Switcher Handler
    skinOpts.forEach(opt => {
        opt.addEventListener('click', () => {
            skinOpts.forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            selectedSkin = opt.getAttribute('data-skin');
            updatePlayerSkins();
            playCustomPitch(700, 0.05);
        });
    });

    // Tab Switcher Handler
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (isPlaying) stopGame();
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeGameMode = btn.getAttribute('data-game');

            canvasCatcher.classList.remove('active');
            canvasRunner.classList.remove('active');
            canvasShooter.classList.remove('active');
            controlsCatcher.style.display = 'none';
            controlsRunner.style.display = 'none';
            controlsShooter.style.display = 'none';
            legendCatcher.style.display = 'none';
            if (timerBox) timerBox.style.display = 'none';

            if (activeGameMode === 'catcher') {
                canvasCatcher.classList.add('active');
                controlsCatcher.style.display = 'flex';
                legendCatcher.style.display = 'flex';
                if (timerBox) timerBox.style.display = 'inline';
            } else if (activeGameMode === 'runner') {
                canvasRunner.classList.add('active');
                controlsRunner.style.display = 'flex';
            } else if (activeGameMode === 'shooter') {
                canvasShooter.classList.add('active');
                controlsShooter.style.display = 'flex';
            }
            updateHighscoreDisplay();
        });
    });

    if (gameLaunchBtn && gameModal) {
        gameLaunchBtn.addEventListener('click', () => {
            gameModal.style.display = 'flex';
        });

        if (gameCloseBtn) {
            gameCloseBtn.addEventListener('click', () => {
                gameModal.style.display = 'none';
                stopGame();
            });
        }
    }

    const movePlayer = (dir) => {
        if (dir === 'left') {
            playerX = Math.max(10, playerX - 14);
            shooterX = Math.max(10, shooterX - 12);
        }
        if (dir === 'right') {
            playerX = Math.min(90, playerX + 14);
            shooterX = Math.min(90, shooterX + 12);
        }
        if (playerEl) playerEl.style.left = playerX + '%';
        if (shooterPlayer) shooterPlayer.style.left = shooterX + '%';
    };

    const triggerRunnerJump = () => {
        if (!isPlaying || activeGameMode !== 'runner' || isJumping) return;
        isJumping = true;
        if (runnerPlayer) runnerPlayer.classList.add('jumping');
        playCustomPitch(650, 0.1);
        setTimeout(() => {
            if (runnerPlayer) runnerPlayer.classList.remove('jumping');
            isJumping = false;
        }, 400);
    };

    const triggerShooterFire = () => {
        if (!isPlaying || activeGameMode !== 'shooter' || bulletActive) return;
        bulletActive = true;
        bulletX = shooterX;
        bulletY = 40;
        if (shooterBullet) {
            shooterBullet.style.left = bulletX + '%';
            shooterBullet.style.bottom = bulletY + 'px';
            shooterBullet.style.display = 'block';
        }
        playCustomPitch(900, 0.06);
    };

    if (btnLeft) btnLeft.addEventListener('click', () => movePlayer('left'));
    if (btnRight) btnRight.addEventListener('click', () => movePlayer('right'));
    if (btnJump) btnJump.addEventListener('click', triggerRunnerJump);
    if (btnShootLeft) btnShootLeft.addEventListener('click', () => movePlayer('left'));
    if (btnShootRight) btnShootRight.addEventListener('click', () => movePlayer('right'));
    if (btnShootFire) btnShootFire.addEventListener('click', triggerShooterFire);

    document.addEventListener('keydown', (e) => {
        if (!isPlaying) return;
        if (activeGameMode === 'catcher') {
            if (e.key === 'ArrowLeft') movePlayer('left');
            if (e.key === 'ArrowRight') movePlayer('right');
        } else if (activeGameMode === 'runner') {
            if (e.key === ' ' || e.key === 'ArrowUp') {
                e.preventDefault();
                triggerRunnerJump();
            }
        } else if (activeGameMode === 'shooter') {
            if (e.key === 'ArrowLeft') movePlayer('left');
            if (e.key === 'ArrowRight') movePlayer('right');
            if (e.key === ' ' || e.key === 'ArrowUp') {
                e.preventDefault();
                triggerShooterFire();
            }
        }
    });

    const spawnItem = () => {
        itemX = Math.floor(Math.random() * 80) + 10;
        itemY = 10;
        const rand = Math.random();
        if (rand < 0.65) itemType = '⭐';
        else if (rand < 0.85) itemType = '💎';
        else itemType = '💣';

        if (itemEl) {
            itemEl.innerText = itemType;
            itemEl.style.left = itemX + '%';
            itemEl.style.top = itemY + 'px';
        }
    };

    const spawnShooterEnemy = () => {
        enemyX = Math.floor(Math.random() * 70) + 15;
        enemyY = 10;
        enemyDir = Math.random() > 0.5 ? 1 : -1;
        const enemyIcons = ['🛸', '👾', '🪐'];
        if (shooterEnemy) {
            shooterEnemy.innerText = enemyIcons[Math.floor(Math.random() * enemyIcons.length)];
            shooterEnemy.style.left = enemyX + '%';
            shooterEnemy.style.top = enemyY + 'px';
        }
    };

    const stopGame = () => {
        isPlaying = false;
        clearInterval(gameLoopInterval);
        clearInterval(timerInterval);
        if (startGameBtn) startGameBtn.style.display = 'inline-block';
        if (shooterBullet) shooterBullet.style.display = 'none';
    };

    const playCustomPitch = (freq, duration = 0.1) => {
        if (!sfxEnabled) return;
        try {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            if (audioCtx.state === 'suspended') audioCtx.resume();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        } catch (e) {}
    };

    if (startGameBtn) {
        startGameBtn.addEventListener('click', () => {
            isPlaying = true;
            startGameBtn.style.display = 'none';

            if (activeGameMode === 'catcher') {
                // GAME 1: STAR CATCHER EX
                catcherScore = 0;
                timeLeft = 30;
                comboStreak = 0;
                if (scoreEl) scoreEl.innerText = catcherScore;
                if (timerEl) timerEl.innerText = timeLeft;
                if (comboEl) {
                    comboEl.innerText = 'COMBO x1';
                    comboEl.classList.remove('active');
                }

                spawnItem();

                timerInterval = setInterval(() => {
                    timeLeft--;
                    if (timerEl) timerEl.innerText = timeLeft;
                    if (timeLeft <= 0) {
                        stopGame();
                        let msg = `🎮 GAME OVER!\nYour Final Score: ${catcherScore} Points!`;
                        if (catcherScore > catcherHighscore) {
                            catcherHighscore = catcherScore;
                            localStorage.setItem('pixel_catcher_highscore', catcherHighscore);
                            if (highscoreEl) highscoreEl.innerText = catcherHighscore;
                            msg = `🏆 NEW HIGH SCORE RECORD! 🎉\nYour Score: ${catcherScore} Points!`;
                            playCustomPitch(880, 0.4);
                        }
                        alert(msg);
                    }
                }, 1000);

                gameLoopInterval = setInterval(() => {
                    itemY += 14;
                    if (itemEl) itemEl.style.top = itemY + 'px';

                    if (itemY >= 190) {
                        if (Math.abs(itemX - playerX) < 18) {
                            if (itemType === '⭐') {
                                comboStreak++;
                                catcherScore += 100 * Math.min(comboStreak, 4);
                                playCustomPitch(587, 0.08);
                            } else if (itemType === '💎') {
                                comboStreak++;
                                catcherScore += 300 * Math.min(comboStreak, 4);
                                playCustomPitch(880, 0.12);
                            } else if (itemType === '💣') {
                                comboStreak = 0;
                                catcherScore = Math.max(0, catcherScore - 150);
                                playCustomPitch(150, 0.2);
                            }

                            if (scoreEl) scoreEl.innerText = catcherScore;

                            if (comboEl) {
                                if (comboStreak > 1) {
                                    comboEl.innerText = `COMBO x${comboStreak}! 🔥`;
                                    comboEl.classList.add('active');
                                } else {
                                    comboEl.classList.remove('active');
                                }
                            }
                        } else {
                            if (itemType !== '💣') {
                                comboStreak = 0;
                                if (comboEl) comboEl.classList.remove('active');
                            }
                        }
                        spawnItem();
                    }
                }, 70);

            } else if (activeGameMode === 'runner') {
                // GAME 2: PIXEL RUNNER
                runnerScore = 0;
                obstacleX = 420;
                runnerSpeed = 10;
                if (scoreEl) scoreEl.innerText = runnerScore;

                const obstacleIcons = ['🌵', '☄️', '🪨'];

                gameLoopInterval = setInterval(() => {
                    obstacleX -= runnerSpeed;
                    if (runnerObstacle) runnerObstacle.style.right = (440 - obstacleX) + 'px';

                    if (obstacleX <= 80 && obstacleX >= 30 && !isJumping) {
                        stopGame();
                        playCustomPitch(120, 0.35);
                        let msg = `💥 CRASH! GAME OVER!\nYour Runner Score: ${runnerScore} Points!`;
                        if (runnerScore > runnerHighscore) {
                            runnerHighscore = runnerScore;
                            localStorage.setItem('pixel_runner_highscore', runnerHighscore);
                            if (highscoreEl) highscoreEl.innerText = runnerHighscore;
                            msg = `🏆 NEW HIGH SCORE RECORD! 🎉\nRunner Score: ${runnerScore} Points!`;
                        }
                        alert(msg);
                        return;
                    }

                    if (obstacleX <= -30) {
                        obstacleX = 420;
                        runnerScore += 100;
                        if (scoreEl) scoreEl.innerText = runnerScore;
                        runnerSpeed = Math.min(18, runnerSpeed + 0.5);
                        if (runnerObstacle) {
                            runnerObstacle.innerText = obstacleIcons[Math.floor(Math.random() * obstacleIcons.length)];
                        }
                    }
                }, 40);

            } else if (activeGameMode === 'shooter') {
                // GAME 3: SPACE SHOOTER
                shooterScore = 0;
                bulletActive = false;
                if (scoreEl) scoreEl.innerText = shooterScore;

                spawnShooterEnemy();

                gameLoopInterval = setInterval(() => {
                    // Enemy horizontal patrol & descend
                    enemyX += enemyDir * 3;
                    if (enemyX >= 85 || enemyX <= 15) enemyDir *= -1;
                    enemyY += 1.2;

                    if (shooterEnemy) {
                        shooterEnemy.style.left = enemyX + '%';
                        shooterEnemy.style.top = enemyY + 'px';
                    }

                    // Bullet movement
                    if (bulletActive) {
                        bulletY += 16;
                        if (shooterBullet) shooterBullet.style.bottom = bulletY + 'px';

                        // Bullet hits enemy
                        if (bulletY >= 180 && Math.abs(bulletX - enemyX) < 15) {
                            shooterScore += 150;
                            if (scoreEl) scoreEl.innerText = shooterScore;
                            playCustomPitch(750, 0.15); // Blast sound
                            bulletActive = false;
                            if (shooterBullet) shooterBullet.style.display = 'none';
                            spawnShooterEnemy();
                        }

                        // Bullet off screen
                        if (bulletY >= 230) {
                            bulletActive = false;
                            if (shooterBullet) shooterBullet.style.display = 'none';
                        }
                    }

                    // Enemy reaches player ground -> Game Over
                    if (enemyY >= 180) {
                        stopGame();
                        playCustomPitch(110, 0.4);
                        let msg = `💥 ALIEN INVASION! GAME OVER!\nYour Shooter Score: ${shooterScore} Points!`;
                        if (shooterScore > shooterHighscore) {
                            shooterHighscore = shooterScore;
                            localStorage.setItem('pixel_shooter_highscore', shooterHighscore);
                            if (highscoreEl) highscoreEl.innerText = shooterHighscore;
                            msg = `🏆 NEW HIGH SCORE RECORD! 🎉\nShooter Score: ${shooterScore} Points!`;
                        }
                        alert(msg);
                    }
                }, 40);
            }
        });
    }
});
