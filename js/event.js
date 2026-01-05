// 搜索事件
$('#search-btn').on('click',function(){
    var text = $('#txt').val()
    window.open('https://www.baidu.com/s?wd='+text)
    $('#txt').val('')
})
// 输入框回车事件
$('#txt').on('keydown',function(event){
    if(event.keyCode===13){
        window.open('https://www.baidu.com/s?wd='+ event.target.value)
        event.target.value=''
    }
})
