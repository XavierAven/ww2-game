var MENU_MUSIC_KEY = 'menuMusic';
var MENU_MUSIC_VOLUME = 0.32;
var MENU_MUSIC_SCENES = ['titleScreen','levelSelector'];

function canPlayMenuMusic(scene)
{
    return MENU_MUSIC_SCENES.indexOf(scene.scene.key) !== -1 && scene.scene.isActive(scene.scene.key);
}

function startMenuMusic(scene)
{
    if(!scene.cache.audio.exists(MENU_MUSIC_KEY))
    {
        return;
    }

    var music = scene.sound.get(MENU_MUSIC_KEY);

    if(!music)
    {
        music = scene.sound.add(MENU_MUSIC_KEY,{loop:true,volume:MENU_MUSIC_VOLUME});
    }

    music.setVolume(MENU_MUSIC_VOLUME);
    music.setLoop(true);

    if(scene.sound.locked)
    {
        scene.sound.once('unlocked',function()
        {
            if(!music.isPlaying && canPlayMenuMusic(scene))
            {
                music.play();
            }
        });
        return;
    }

    if(!music.isPlaying && canPlayMenuMusic(scene))
    {
        music.play();
    }
}

function stopMenuMusic(scene)
{
    var music = scene.sound.get(MENU_MUSIC_KEY);

    if(music && music.isPlaying)
    {
        music.stop();
    }
}

class titleScreen extends Phaser.Scene
{
    constructor()
    {
        super({key:"titleScreen"});
    }

    preload()
    {
        this.load.image('titleBg','assets/sprites/menuu.png');
        this.load.audio('clickSound','assets/sprites/click.mp3');
        this.load.audio('menuMusic','assets/sprites/musica_menu.mp3');
        this.load.spritesheet('titleSoldier','assets/sprites/soldado_01.png',
        {
            frameWidth:56,
            frameHeight:116
        });
        this.load.spritesheet('titlePlane','assets/sprites/avion_01.png',
        {
            frameWidth:627,
            frameHeight:627
        });
    }

    create()
    {
        this.startMenuMusic();
        this.input.once('pointerdown',function()
        {
            this.startMenuMusic();
        },this);

        this.add.image(185,275,'titleBg').setDisplaySize(370,550);
        this.add.rectangle(185,275,370,550,0x10130f,0.5);
        this.add.rectangle(185,275,370,550,0x000000,0.22);

        this.add.text(185,94,'WW2 GAME',
        {
            fontFamily:'Arial',
            fontSize:'46px',
            color:'#ffffff',
            fontStyle:'bold',
            stroke:'#000000',
            strokeThickness:6
        }).setOrigin(0.5);

        this.add.text(185,143,'Inspirado en la Segunda Guerra Mundial',
        {
            fontFamily:'Arial',
            fontSize:'16px',
            color:'#eeeeee',
            align:'center',
            wordWrap:{width:310}
        }).setOrigin(0.5);

        this.add.rectangle(185,268,285,130,0x2f3b29,0.72)
            .setStrokeStyle(2,0xffffff,0.35);

        this.add.text(185,238,'Elige una etapa historica y supera las preguntas para avanzar.',
        {
            fontFamily:'Arial',
            fontSize:'15px',
            color:'#ffffff',
            align:'center',
            wordWrap:{width:250}
        }).setOrigin(0.5);

        this.add.text(185,305,'1939 - 1945',
        {
            fontFamily:'Arial',
            fontSize:'24px',
            color:'#f0d48a',
            fontStyle:'bold'
        }).setOrigin(0.5);

        this.add.sprite(76,424,'titleSoldier',0)
            .setScale(0.58)
            .setDepth(3);

        this.add.sprite(288,422,'titlePlane',0)
            .setScale(0.11)
            .setAngle(-12)
            .setDepth(3);

        this.createStartButton();
        this.createFullscreenButton();
    }

    createStartButton()
    {
        var button = this.add.rectangle(185,382,230,58,0xb54848,0.98)
            .setStrokeStyle(3,0xffffff,0.78)
            .setInteractive({useHandCursor:true});

        var label = this.add.text(185,382,'Iniciar juego',
        {
            fontFamily:'Arial',
            fontSize:'22px',
            color:'#ffffff',
            fontStyle:'bold'
        }).setOrigin(0.5);

        button.on('pointerover',function()
        {
            button.setScale(1.05);
            label.setScale(1.05);
        });

        button.on('pointerout',function()
        {
            button.setScale(1);
            label.setScale(1);
        });

        button.on('pointerdown',function()
        {
            this.playClickSound();
            this.scene.start('levelSelector');
        },this);
    }

    createFullscreenButton()
    {
        var fullscreenButton = this.add.text(185,505,'Pantalla completa',
        {
            fontFamily:'Arial',
            fontSize:'14px',
            color:'#ffffff',
            backgroundColor:'#333333',
            padding:{x:12,y:6}
        }).setOrigin(0.5).setInteractive({useHandCursor:true});

        fullscreenButton.on('pointerdown',function()
        {
            this.playClickSound();

            if(!this.scale.isFullscreen)
            {
                this.scale.startFullscreen();
            }
        },this);
    }

    playClickSound()
    {
        if(this.cache.audio.exists('clickSound'))
        {
            this.sound.play('clickSound',{volume:0.45});
        }
    }

    startMenuMusic()
    {
        startMenuMusic(this);
    }
}

class levelSelector extends Phaser.Scene
{
    constructor()
    {
        super({key:"levelSelector"});
    }

    preload()
    {
        this.load.audio('menuMusic','assets/sprites/musica_menu.mp3');
    }

    create()
    {
        this.startMenuMusic();
        this.input.once('pointerdown',function()
        {
            this.startMenuMusic();
        },this);

        this.add.rectangle(185,275,370,550,0x1c2418,1);
        this.add.rectangle(185,275,300,430,0x2f3b29,1);
        this.add.rectangle(185,275,270,400,0x111111,0.22);

        this.add.text(185,95,'Selecciona nivel',
        {
            fontFamily:'Arial',
            fontSize:'30px',
            color:'#ffffff'
        }).setOrigin(0.5);

        this.add.text(185,130,'Elige una dificultad para empezar',
        {
            fontFamily:'Arial',
            fontSize:'14px',
            color:'#d8d8d8'
        }).setOrigin(0.5);

        this.createLevelButton(185,210,1,'1939-1941','Inicio de la guerra',0x3a7bd5);
        this.createLevelButton(185,300,2,'1942-1943','Punto de inflexion',0x2f9b69);
        this.createLevelButton(185,390,3,'1944-1945','Final de la guerra',0xb54848);
        this.createMenuButton();
        this.createFullscreenButton();
    }

    createLevelButton(x,y,level,title,subtitle,color)
    {
        var button = this.add.rectangle(x,y,250,62,color,0.95)
            .setStrokeStyle(3,0xffffff,0.75)
            .setInteractive({useHandCursor:true});

        var titleText = this.add.text(x,y - 10,title,
        {
            fontFamily:'Arial',
            fontSize:'22px',
            color:'#ffffff'
        }).setOrigin(0.5);

        var subtitleText = this.add.text(x,y + 14,subtitle,
        {
            fontFamily:'Arial',
            fontSize:'12px',
            color:'#f0f0f0'
        }).setOrigin(0.5);

        button.on('pointerover',function()
        {
            button.setScale(1.05);
            titleText.setScale(1.05);
            subtitleText.setScale(1.05);
        });

        button.on('pointerout',function()
        {
            button.setScale(1);
            titleText.setScale(1);
            subtitleText.setScale(1);
        });

        button.on('pointerdown',function()
        {
            this.playClickSound();
            this.stopMenuMusic();
            this.scene.start('gameState',{level:level});
        },this);
    }

    createMenuButton()
    {
        var menuButton = this.add.text(185,460,'Volver al menu',
        {
            fontFamily:'Arial',
            fontSize:'15px',
            color:'#ffffff',
            backgroundColor:'#333333',
            padding:{x:12,y:6}
        }).setOrigin(0.5).setInteractive({useHandCursor:true});

        menuButton.on('pointerdown',function()
        {
            this.playClickSound();
            this.scene.start('titleScreen');
        },this);
    }

    createFullscreenButton()
    {
        var fullscreenButton = this.add.text(185,508,'Pantalla completa',
        {
            fontFamily:'Arial',
            fontSize:'14px',
            color:'#ffffff',
            backgroundColor:'#333333',
            padding:{x:12,y:6}
        }).setOrigin(0.5).setInteractive({useHandCursor:true});

        fullscreenButton.on('pointerdown',function()
        {
            this.playClickSound();

            if(!this.scale.isFullscreen)
            {
                this.scale.startFullscreen();
            }
        },this);
    }

    playClickSound()
    {
        if(this.cache.audio.exists('clickSound'))
        {
            this.sound.play('clickSound',{volume:0.45});
        }
    }

    startMenuMusic()
    {
        startMenuMusic(this);
    }

    stopMenuMusic()
    {
        stopMenuMusic(this);
    }
}

class gameState extends Phaser.Scene
{
    constructor()
    {
        super({key:"gameState"});
    }
    init(data)
    {
        this.selectedLevel = data.level || 1;
    }
    preload()
    { //Cargamos los assets en memoria  
        this.load.image('bg','assets/sprites/bg.jpg');
        this.load.image('level1Bg','assets/sprites/fondo.png');
        this.load.image('level2Bg','assets/sprites/fondo_02.png');
        this.load.image('level3Bg','assets/sprites/fondo_03.png');
        this.load.spritesheet('soldado01','assets/sprites/soldado_01.png',
        {
            frameWidth:56,
            frameHeight:116
        });
        this.load.spritesheet('avion01','assets/sprites/avion_01.png',
        {
            frameWidth:627,
            frameHeight:627
        });
        this.load.spritesheet('soldadoo03','assets/sprites/soldadoo_03.png',
        {
            frameWidth:724,
            frameHeight:543
        });
        this.load.image('bullet01','assets/sprites/bullet_01.png');
        this.load.audio('clickSound','assets/sprites/click.mp3');
        this.load.audio('shotSound','assets/sprites/disparo-unico.mp3');
        this.load.audio('explosionSound','assets/sprites/explosion.wav');
        this.load.audio('correctSound','assets/sprites/correcto.mp3');
        this.load.audio('errorSound','assets/sprites/error.mp3');
        this.load.audio('deathSound','assets/sprites/muerte.mp3');
        this.load.audio('victorySound','assets/sprites/visctoria.mp3');
        this.load.spritesheet('nazzi01','assets/sprites/nazzi_01.png',
        {
            frameWidth:627,
            frameHeight:627
        });
        this.load.spritesheet('nazzii02','assets/sprites/nazzii_02.png',
        {
            frameWidth:724,
            frameHeight:543
        });
        this.load.spritesheet('nazzii03','assets/sprites/nazzii_03.png',
        {
            frameWidth:724,
            frameHeight:543
        });
        this.load.image('bullet02','assets/sprites/bullet_02.png');
    }
    create()
    { //Pintamos los assets en pantalla   
        this.stopMenuMusic();
        this.levelComplete = false;
        this.correctSound = this.sound.add('correctSound',{volume:0.55});
        this.errorSound = this.sound.add('errorSound',{volume:0.55});

        if(this.selectedLevel === 1)
        {
            this.createLevelOne();
        }
        else if(this.selectedLevel === 2)
        {
            this.createLevelTwo();
        }
        else if(this.selectedLevel === 3)
        {
            this.createLevelThree();
        }
        else
        {
            this.bg = this.add.image(185,275,'bg').setDisplaySize(370,550);
        }

        this.add.rectangle(185,36,370,72,0x111111,0.72);
        this.add.text(16,18,this.getLevelTitle(),
        {
            fontFamily:'Arial',
            fontSize:'24px',
            color:'#ffffff'
        }).setDepth(15);

        this.add.text(16,47,this.getLevelText(),
        {
            fontFamily:'Arial',
            fontSize:'13px',
            color:'#e8e8e8'
        }).setDepth(15);

        var backButton = this.add.text(260,26,'Cambiar',
        {
            fontFamily:'Arial',
            fontSize:'16px',
            color:'#ffffff',
            backgroundColor:'#333333',
            padding:{x:10,y:6}
        }).setDepth(15).setInteractive({useHandCursor:true});

        backButton.on('pointerdown',function()
        {
            this.playClickSound();
            this.scene.start('levelSelector');
        },this);

        var fullscreenButton = this.add.text(185,520,'Pantalla completa',
        {
            fontFamily:'Arial',
            fontSize:'14px',
            color:'#ffffff',
            backgroundColor:'#333333',
            padding:{x:10,y:5}
        }).setOrigin(0.5).setDepth(15).setInteractive({useHandCursor:true});

        fullscreenButton.on('pointerdown',function()
        {
            this.playClickSound();

            if(!this.scale.isFullscreen)
            {
                this.scale.startFullscreen();
            }
        },this);
    }
    update()
    { //Actualizamos los assets en cada frame
        if(this.selectedLevel === 1 && !this.levelComplete)
        {
            if(this.questionActive)
            {
                return;
            }

            this.updateLevelOne();
            this.updatePlayer();
            this.updateBullets();
            this.updateEnemies();
            this.updateEnemyBullets();
            this.checkBulletEnemyCollisions();
            this.checkEnemyBulletPlayerCollisions();
        }
        else if(this.selectedLevel === 2 && !this.levelComplete)
        {
            if(this.questionActive)
            {
                return;
            }

            this.updateLevelTwo();
            this.updatePlayer();
            this.updateBullets();
            this.updateEnemies();
            this.updateEnemyBullets();
            this.checkBulletEnemyCollisions();
            this.checkEnemyBulletPlayerCollisions();
        }
        else if(this.selectedLevel === 3 && !this.levelComplete)
        {
            if(this.questionActive)
            {
                return;
            }

            this.updateLevelThree();
            this.updatePlayer();
            this.updateBullets();
            this.updateEnemies();
            this.updateEnemyBullets();
            this.checkBulletEnemyCollisions();
            this.checkEnemyBulletPlayerCollisions();
        }
    }

    createLevelOne()
    {
        var texture = this.textures.get('level1Bg').getSourceImage();
        var bgScale = (370 / texture.width) * 1.55;
        var bgWidth = texture.width * bgScale;
        var bgHeight = texture.height * bgScale;

        this.level1Speed = 7;
        this.level1EndY = 0;
        this.shotSound = this.sound.add('shotSound',{volume:0.38});
        this.bg = this.add.image((370 - bgWidth) / 2,550 - bgHeight,'level1Bg')
            .setOrigin(0,0)
            .setScale(bgScale);

        this.createPlayer();
        this.createQuiz();
        this.createHealthBar();
        this.createEnemies();
    }

    updateLevelOne()
    {
        this.bg.y += this.level1Speed * this.game.loop.delta / 1000;

        if(this.bg.y >= this.level1EndY)
        {
            this.bg.y = this.level1EndY;
        }
    }

    createLevelTwo()
    {
        var texture = this.textures.get('level2Bg').getSourceImage();
        var bgScale = (370 / texture.width) * 1.55;
        var bgWidth = texture.width * bgScale;
        var bgHeight = texture.height * bgScale;

        this.level2Speed = 6;
        this.level2EndY = 0;
        this.bg = this.add.image((370 - bgWidth) / 2,550 - bgHeight,'level2Bg')
            .setOrigin(0,0)
            .setScale(bgScale);

        this.createPlayer();
        this.createQuiz();
        this.createHealthBar();
        this.createEnemies();
    }

    updateLevelTwo()
    {
        this.bg.y += this.level2Speed * this.game.loop.delta / 1000;

        if(this.bg.y >= this.level2EndY)
        {
            this.bg.y = this.level2EndY;
        }
    }

    createLevelThree()
    {
        var texture = this.textures.get('level3Bg').getSourceImage();
        var bgScale = (370 / texture.width) * 1.55;
        var bgWidth = texture.width * bgScale;
        var bgHeight = texture.height * bgScale;

        this.level3Speed = 6;
        this.level3EndY = 0;
        this.explosionSound = this.sound.add('explosionSound',{volume:0.5});
        this.bg = this.add.image((370 - bgWidth) / 2,550 - bgHeight,'level3Bg')
            .setOrigin(0,0)
            .setScale(bgScale);

        this.createPlayer();
        this.createQuiz();
        this.createHealthBar();
        this.createEnemies();
    }

    updateLevelThree()
    {
        this.bg.y += this.level3Speed * this.game.loop.delta / 1000;

        if(this.bg.y >= this.level3EndY)
        {
            this.bg.y = this.level3EndY;
        }
    }

    createPlayer()
    {
        if(!this.anims.exists('soldadoWalk'))
        {
            this.anims.create(
            {
                key:'soldadoWalk',
                frames:this.anims.generateFrameNumbers('soldado01',{start:0,end:3}),
                frameRate:8,
                repeat:-1
            });

            this.anims.create(
            {
                key:'soldadoIdle',
                frames:[{key:'soldado01',frame:0}],
                frameRate:1,
                repeat:-1
            });
        }

        if(!this.anims.exists('avionFly'))
        {
            this.anims.create(
            {
                key:'avionFly',
                frames:this.anims.generateFrameNumbers('avion01',{start:0,end:3}),
                frameRate:8,
                repeat:-1
            });
        }

        if(!this.anims.exists('soldadooTank'))
        {
            this.anims.create(
            {
                key:'soldadooTank',
                frames:this.anims.generateFrameNumbers('soldadoo03',{start:0,end:3}),
                frameRate:6,
                repeat:-1
            });
        }

        this.playerSpeed = 120;
        this.playerKeys = this.input.keyboard.addKeys(
        {
            up:'W',
            down:'S',
            left:'A',
            right:'D'
        });

        if(this.selectedLevel === 2)
        {
            this.player = this.add.sprite(185,430,'avion01',0)
                .setScale(0.17)
                .setDepth(10);

            this.player.play('avionFly');
        }
        else if(this.selectedLevel === 3)
        {
            this.player = this.add.sprite(185,430,'soldadoo03',0)
                .setScale(0.18)
                .setAngle(180)
                .setDepth(10);

            this.player.play('soldadooTank');
        }
        else
        {
            this.player = this.add.sprite(185,430,'soldado01',0)
                .setScale(0.55)
                .setDepth(10);

            this.player.play('soldadoIdle');
        }

        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        this.bullets = [];
        this.lastShotTime = 0;
        this.playerInvincible = false;
        this.playerBlinkTween = null;
    }

    createEnemies()
    {
        if(!this.anims.exists('nazziWalk'))
        {
            this.anims.create(
            {
                key:'nazziWalk',
                frames:this.anims.generateFrameNumbers('nazzi01',{start:0,end:3}),
                frameRate:6,
                repeat:-1
            });
        }

        if(!this.anims.exists('nazziiFly'))
        {
            this.anims.create(
            {
                key:'nazziiFly',
                frames:this.anims.generateFrameNumbers('nazzii02',{start:0,end:3}),
                frameRate:6,
                repeat:-1
            });
        }

        if(!this.anims.exists('nazziiTank'))
        {
            this.anims.create(
            {
                key:'nazziiTank',
                frames:this.anims.generateFrameNumbers('nazzii03',{start:0,end:3}),
                frameRate:6,
                repeat:-1
            });
        }

        this.enemies = [];
        this.enemyBullets = [];
        this.enemiesToSpawn = 10;
        this.enemiesSpawned = 0;
        this.enemiesKilled = 0;
        this.questionActive = false;
        this.nextEnemySpawnTime = 1200;
        this.enemyProgressText = this.add.text(16,76,this.getEnemyProgressText(),
        {
            fontFamily:'Arial',
            fontSize:'14px',
            color:'#ffffff'
        }).setDepth(15);
    }

    getEnemyProgressText()
    {
        var enemiesLeft = this.enemiesToSpawn - this.enemiesKilled;
        return 'Eliminados: ' + this.enemiesKilled + '/' + this.enemiesToSpawn + ' | Quedan: ' + enemiesLeft;
    }

    spawnEnemy()
    {
        var enemyKey = 'nazzi01';
        var enemyAnimation = 'nazziWalk';
        var enemyScale = 0.12;
        var enemyAngle = 90;

        if(this.selectedLevel === 2)
        {
            enemyKey = 'nazzii02';
            enemyAnimation = 'nazziiFly';
            enemyScale = 0.16;
            enemyAngle = 180;
        }
        else if(this.selectedLevel === 3)
        {
            enemyKey = 'nazzii03';
            enemyAnimation = 'nazziiTank';
            enemyScale = 0.18;
            enemyAngle = 0;
        }

        var enemy = this.add.sprite(
            Phaser.Math.Between(55,315),
            Phaser.Math.Between(95,210),
            enemyKey,
            0
        )
            .setScale(enemyScale)
            .setAngle(enemyAngle)
            .setDepth(8);

        enemy.play(enemyAnimation);
        enemy.speedX = Phaser.Math.Between(18,42) * Phaser.Math.RND.pick([-1,1]);
        enemy.nextShotTime = this.time.now + Phaser.Math.Between(700,1800);

        this.enemies.push(enemy);
        this.enemiesSpawned++;
        this.nextEnemySpawnTime = this.time.now + Phaser.Math.Between(1800,3000);
    }

    updateEnemies()
    {
        if(this.enemiesSpawned < this.enemiesToSpawn && this.time.now >= this.nextEnemySpawnTime)
        {
            this.spawnEnemy();
        }

        for(var i = this.enemies.length - 1; i >= 0; i--)
        {
            var enemy = this.enemies[i];
            enemy.x += enemy.speedX * this.game.loop.delta / 1000;

            var enemyHalfW = enemy.displayWidth / 2;
            if(enemy.x < enemyHalfW || enemy.x > 370 - enemyHalfW)
            {
                enemy.speedX *= -1;
            }

            if(this.time.now >= enemy.nextShotTime)
            {
                this.shootEnemyBullet(enemy);
                enemy.nextShotTime = this.time.now + Phaser.Math.Between(1200,2400);
            }
        }
    }

    shootEnemyBullet(enemy)
    {
        var bullet = this.add.image(enemy.x,enemy.y + 34,'bullet02')
            .setScale(1.4)
            .setDepth(7);

        if((this.selectedLevel === 1 || this.selectedLevel === 2) && this.shotSound)
        {
            this.shotSound.play();
        }
        else if(this.selectedLevel === 3 && this.explosionSound)
        {
            this.explosionSound.play();
        }

        bullet.speed = 160;
        this.enemyBullets.push(bullet);
    }

    updateEnemyBullets()
    {
        for(var i = this.enemyBullets.length - 1; i >= 0; i--)
        {
            var bullet = this.enemyBullets[i];
            bullet.y += bullet.speed * this.game.loop.delta / 1000;

            if(bullet.y > 570)
            {
                bullet.destroy();
                this.enemyBullets.splice(i,1);
            }
        }
    }

    updatePlayer()
    {
        var deltaSeconds = this.game.loop.delta / 1000;
        var directionX = 0;
        var directionY = 0;

        if(this.playerKeys.left.isDown)
        {
            directionX = -1;
        }
        else if(this.playerKeys.right.isDown)
        {
            directionX = 1;
        }

        if(this.playerKeys.up.isDown)
        {
            directionY = -1;
        }
        else if(this.playerKeys.down.isDown)
        {
            directionY = 1;
        }

        if(directionX !== 0 || directionY !== 0)
        {
            this.player.x += directionX * this.playerSpeed * deltaSeconds;
            this.player.y += directionY * this.playerSpeed * deltaSeconds;

            if(this.selectedLevel === 2)
            {
                this.player.play('avionFly',true);
            }
            else if(this.selectedLevel === 3)
            {
                this.player.play('soldadooTank',true);
            }
            else
            {
                this.player.play('soldadoWalk',true);
            }

            if(directionX !== 0)
            {
                this.player.setFlipX(this.selectedLevel !== 2 && directionX < 0);
            }
        }
        else
        {
            if(this.selectedLevel === 2)
            {
                this.player.play('avionFly',true);
            }
            else if(this.selectedLevel === 3)
            {
                this.player.play('soldadooTank',true);
            }
            else
            {
                this.player.play('soldadoIdle',true);
            }
        }

        var halfW = this.player.displayWidth / 2;
        var halfH = this.player.displayHeight / 2;
        this.player.x = Phaser.Math.Clamp(this.player.x,halfW,370 - halfW);
        this.player.y = Phaser.Math.Clamp(this.player.y,88 + halfH,550 - halfH);

        if(Phaser.Input.Keyboard.JustDown(this.spaceKey))
        {
            this.shootBullet();
        }
    }

    shootBullet()
    {
        if(this.time.now - this.lastShotTime < 180)
        {
            return;
        }

        this.lastShotTime = this.time.now;

        var bullet = this.add.image(this.player.x,this.player.y - 38,'bullet01');

        bullet
            .setActive(true)
            .setVisible(true)
            .setScale(1.4)
            .setDepth(9);

        bullet.speed = 320;
        this.bullets.push(bullet);

        if((this.selectedLevel === 1 || this.selectedLevel === 2) && this.shotSound)
        {
            this.shotSound.play();
        }
        else if(this.selectedLevel === 3 && this.explosionSound)
        {
            this.explosionSound.play();
        }
    }

    updateBullets()
    {
        for(var i = this.bullets.length - 1; i >= 0; i--)
        {
            var bullet = this.bullets[i];

            bullet.y -= bullet.speed * this.game.loop.delta / 1000;

            if(bullet.y < -20)
            {
                bullet.destroy();
                this.bullets.splice(i,1);
            }
        }
    }

    checkBulletEnemyCollisions()
    {
        if(this.questionActive)
        {
            return;
        }

        for(var bulletIndex = this.bullets.length - 1; bulletIndex >= 0; bulletIndex--)
        {
            var bullet = this.bullets[bulletIndex];
            var bulletBounds = bullet.getBounds();

            for(var enemyIndex = this.enemies.length - 1; enemyIndex >= 0; enemyIndex--)
            {
                var enemy = this.enemies[enemyIndex];

                if(Phaser.Geom.Intersects.RectangleToRectangle(bulletBounds,enemy.getBounds()))
                {
                    bullet.destroy();
                    this.bullets.splice(bulletIndex,1);
                    this.showQuestion(enemy);

                    break;
                }
            }
        }
    }

    checkEnemyBulletPlayerCollisions()
    {
        var playerBounds = this.player.getBounds();

        for(var i = this.enemyBullets.length - 1; i >= 0; i--)
        {
            var bullet = this.enemyBullets[i];

            if(Phaser.Geom.Intersects.RectangleToRectangle(bullet.getBounds(),playerBounds))
            {
                bullet.destroy();
                this.enemyBullets.splice(i,1);

                if(!this.playerInvincible)
                {
                    this.damagePlayer(15);
                }
            }
        }
    }

    createQuiz()
    {
        this.questionPool = [];
        this.refillQuestionPool();
    }

    refillQuestionPool()
    {
        var levelKey = 'level' + this.selectedLevel;
        var allQuestions = QUESTION_BANK[levelKey].slice();

        for(var i = allQuestions.length - 1; i > 0; i--)
        {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = allQuestions[i];
            allQuestions[i] = allQuestions[j];
            allQuestions[j] = tmp;
        }

        this.questionPool = allQuestions;
    }

    getNextQuestion()
    {
        if(this.questionPool.length === 0)
        {
            this.refillQuestionPool();
        }

        return this.questionPool.pop();
    }

    createHealthBar()
    {
        this.playerHealth = 100;
        this.healthBarBg = this.add.rectangle(258,80,92,12,0x4b1111,1).setOrigin(0,0.5).setDepth(15);
        this.healthBar = this.add.rectangle(258,80,92,12,0x2ecc71,1).setOrigin(0,0.5).setDepth(16);
        this.healthText = this.add.text(258,58,'Vida',
        {
            fontFamily:'Arial',
            fontSize:'13px',
            color:'#ffffff'
        }).setDepth(15);
    }

    updateHealthBar()
    {
        var healthWidth = 92 * (this.playerHealth / 100);
        this.healthBar.displayWidth = healthWidth;

        if(this.playerHealth <= 35)
        {
            this.healthBar.setFillStyle(0xe74c3c,1);
        }
        else if(this.playerHealth <= 65)
        {
            this.healthBar.setFillStyle(0xf1c40f,1);
        }
        else
        {
            this.healthBar.setFillStyle(0x2ecc71,1);
        }
    }

    showQuestion(enemy)
    {
        this.questionActive = true;
        this.questionAnswered = false;
        this.currentQuestionEnemy = enemy;
        var question = this.getNextQuestion();

        this.questionPanel = this.add.container(0,0).setDepth(30);
        this.questionPanel.add(this.add.rectangle(185,275,340,360,0x000000,0.88));
        this.questionPanel.add(this.add.rectangle(185,275,320,340,0x2f3b29,1).setStrokeStyle(2,0xffffff,0.55));

        this.questionPanel.add(this.add.text(185,145,question.text,
        {
            fontFamily:'Arial',
            fontSize:'16px',
            color:'#ffffff',
            align:'center',
            wordWrap:{width:285}
        }).setOrigin(0.5));

        for(var i = 0; i < question.answers.length; i++)
        {
            this.createAnswerButton(i,question.answers[i],question.correct,enemy);
        }
    }

    createAnswerButton(index,answer,correctIndex,enemy)
    {
        var y = 220 + index * 48;
        var button = this.add.rectangle(185,y,280,34,0x263b5f,1)
            .setStrokeStyle(1,0xffffff,0.55)
            .setInteractive({useHandCursor:true});

        var label = this.add.text(185,y,String.fromCharCode(65 + index) + ') ' + answer,
        {
            fontFamily:'Arial',
            fontSize:'14px',
            color:'#ffffff',
            align:'center',
            wordWrap:{width:260}
        }).setOrigin(0.5);

        button.on('pointerover',function()
        {
            button.fillColor = 0x3a5f96;
        });

        button.on('pointerout',function()
        {
            button.fillColor = 0x263b5f;
        });

        button.on('pointerdown',function()
        {
            if(this.questionAnswered)
            {
                return;
            }

            this.playClickSound();
            this.questionAnswered = true;

            if(index === correctIndex)
            {
                button.setStrokeStyle(4,0x2ecc71,1);

                if(this.correctSound)
                {
                    this.correctSound.play();
                }
            }
            else
            {
                button.setStrokeStyle(4,0xe74c3c,1);

                if(this.errorSound)
                {
                    this.errorSound.play();
                }
            }

            this.time.delayedCall(650,function()
            {
                this.answerQuestion(index === correctIndex,enemy);
            },[],this);
        },this);

        this.questionPanel.add(button);
        this.questionPanel.add(label);
    }

    answerQuestion(isCorrect,enemy)
    {
        this.questionPanel.destroy(true);
        this.questionPanel = null;
        this.questionActive = false;

        if(isCorrect)
        {
            this.killEnemy(enemy);
        }
        else
        {
            this.damagePlayer(25);
        }
    }

    damagePlayer(amount)
    {
        this.playerHealth = Math.max(0,this.playerHealth - amount);
        this.updateHealthBar();
        this.startInvincibility();

        if(this.playerHealth <= 0)
        {
            this.gameOver();
        }
    }

    startInvincibility()
    {
        if(this.playerBlinkTween)
        {
            this.playerBlinkTween.stop();
            this.playerBlinkTween = null;
        }

        this.player.setAlpha(1);
        this.playerInvincible = true;

        this.playerBlinkTween = this.tweens.add(
        {
            targets: this.player,
            alpha: 0.1,
            duration: 90,
            yoyo: true,
            repeat: 9,
            onComplete: () =>
            {
                this.player.setAlpha(1);
                this.playerInvincible = false;
                this.playerBlinkTween = null;
            }
        });
    }

    killEnemy(enemy)
    {
        var enemyIndex = this.enemies.indexOf(enemy);

        if(enemyIndex === -1)
        {
            return;
        }

        enemy.destroy();
        this.enemies.splice(enemyIndex,1);
        this.enemiesKilled++;
        this.enemyProgressText.setText(this.getEnemyProgressText());

        if(this.enemiesKilled >= this.enemiesToSpawn)
        {
            this.finishLevel();
        }
    }

    gameOver()
    {
        if(this.levelComplete)
        {
            return;
        }

        this.levelComplete = true;
        this.playEndSound('deathSound',0.7);

        this.add.rectangle(185,275,370,550,0x680000,0.78).setDepth(20);
        this.add.rectangle(185,275,370,550,0xff0000,0.16).setDepth(21);

        this.add.text(185,178,'☠',
        {
            fontFamily:'Arial',
            fontSize:'88px',
            color:'#ffffff',
            stroke:'#2a0000',
            strokeThickness:6
        }).setOrigin(0.5).setDepth(22);

        this.add.text(185,235,'Has perdido',
        {
            fontFamily:'Arial',
            fontSize:'30px',
            color:'#ffffff',
            fontStyle:'bold',
            stroke:'#2a0000',
            strokeThickness:5
        }).setOrigin(0.5).setDepth(22);

        var menuButton = this.add.text(185,295,'Volver al menu',
        {
            fontFamily:'Arial',
            fontSize:'18px',
            color:'#ffffff',
            backgroundColor:'#333333',
            padding:{x:14,y:8}
        }).setOrigin(0.5).setDepth(22).setInteractive({useHandCursor:true});

        menuButton.on('pointerdown',function()
        {
            this.playClickSound();
            this.scene.start('levelSelector');
        },this);
    }

    finishLevel()
    {
        if(this.levelComplete)
        {
            return;
        }

        this.levelComplete = true;
        this.playEndSound('victorySound',0.72);

        this.add.rectangle(185,275,370,550,0x063b18,0.78).setDepth(20);
        this.add.rectangle(185,275,370,550,0x00ff62,0.14).setDepth(21);

        this.add.text(185,178,'✓',
        {
            fontFamily:'Arial',
            fontSize:'92px',
            color:'#ffffff',
            stroke:'#00350f',
            strokeThickness:7
        }).setOrigin(0.5).setDepth(22);

        this.add.text(185,235,'Nivel completado',
        {
            fontFamily:'Arial',
            fontSize:'28px',
            color:'#ffffff',
            fontStyle:'bold',
            stroke:'#00350f',
            strokeThickness:5
        }).setOrigin(0.5).setDepth(22);

        var menuButton = this.add.text(185,295,'Volver al menu',
        {
            fontFamily:'Arial',
            fontSize:'18px',
            color:'#ffffff',
            backgroundColor:'#333333',
            padding:{x:14,y:8}
        }).setOrigin(0.5).setDepth(22).setInteractive({useHandCursor:true});

        menuButton.on('pointerdown',function()
        {
            this.playClickSound();
            this.scene.start('levelSelector');
        },this);
    }

    playClickSound()
    {
        if(this.cache.audio.exists('clickSound'))
        {
            this.sound.play('clickSound',{volume:0.45});
        }
    }

    playEndSound(soundKey,volume)
    {
        if(this.cache.audio.exists(soundKey))
        {
            this.sound.play(soundKey,{volume:volume});
        }
    }

    stopMenuMusic()
    {
        stopMenuMusic(this);
    }

    getLevelText()
    {
        if(this.selectedLevel === 1)
        {
            return 'Inicio de la guerra';
        }

        if(this.selectedLevel === 2)
        {
            return 'Punto de inflexion';
        }

        return 'Final de la guerra';
    }

    getLevelTitle()
    {
        if(this.selectedLevel === 1)
        {
            return '1939-1941';
        }

        if(this.selectedLevel === 2)
        {
            return '1942-1943';
        }

        return '1944-1945';
    }
}
