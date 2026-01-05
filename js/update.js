// var fs = require('./index.js')
// console.log(fs)
// fs.readdir('./um-chrome',(err,data)=>{
//   if (err) {
//     console.log("读取失败");
//   }
//   console.log(data);
// })

// $.getScript("./js/lib/require.js",function(data){  //加载test.js,成功后，并执行回调函数
//   console.log("加载js文件");
//   console.log(data)
// });

var version=''
$.getJSON('./manifest.json',data=>{
   version =data.version
})
function update(){
  $.ajax({
    url: 'http://127.0.0.1:8080/test/um-chrome/manifest.json',
    type: 'get',
    data: {},
    success: function(response) {
      if(version!==response.version){
        console.log(123123123)
        //弹框提示更新
        var message = "是否确认更新新版本？";
        dialogBox(message,
          function () {
            console.log("confirmed");

          },
          function(){
            console.log("canceled");
            // do something
          }
        )
        //跟新
        //针对zip解压 读取文件夹替换接口返回的文件
      }
    }
  })
}
// update()
function dialogBox(message, yesCallback, noCallback){
  if(message){
    $('.dialog-message').html(message);
  }
  // 显示遮罩和对话框
  $('.wrap-dialog').removeClass("hide");
  // 确定按钮
  $('#confirm').click(function(){
    $('.wrap-dialog').addClass("hide");
    yesCallback();
  });
  // 取消按钮
  $('#cancel').click(function(){
    $('.wrap-dialog').addClass("hide");
    noCallback();
  });
}
