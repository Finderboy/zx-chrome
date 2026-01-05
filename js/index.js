window.onscroll = function(){
  //回到顶部
  var sllTop = document.documentElement.scrollTop||document.body.scrollTop;
  if(sllTop>100){
    $('#get-top').css('display','block')
  }else{
    $('#get-top').css('display','none')
  }

}
$('#get-top').click(function(){
  $('body,html').animate({
      scrollTop: 0
    },
    200);//
})

