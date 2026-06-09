var config=
{
    type:Phaser.CANVAS,
    parent:'gameFrame',
    width:370,
    height:550,
    backgroundColor:'#1c2418',
    scale:
    {
        mode:Phaser.Scale.FIT,
        autoCenter:Phaser.Scale.CENTER_BOTH,
        width:370,
        height:550
    },
    scene:[titleScreen, levelSelector, gameState], //array con los niveles/pantallas/escenas
    render:
    {
        pixelArt:true
    }
}

var juego = new Phaser.Game(config);
