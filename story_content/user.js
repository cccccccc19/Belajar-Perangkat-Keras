function ExecuteScript(strId)
{
  switch (strId)
  {
      case "65PB95ZqkOD":
        Script1();
        break;
  }
}

function Script1()
{
  var audio = new audio('bgm.mp3'); 

audio.loop = true;

audio.volume = 0.3; 

audio.play();
}

