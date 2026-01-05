
window.$base_url='http://api.dan520.vip'
var index= 0
// localStorage.removeItem('response')
var isFlag =false
let modalBoxDel = document.getElementsByClassName("modalBoxDel")
let delIcon = document.getElementsByClassName("del-icon")
let addXz = document.getElementsByClassName('add-xz')
let firstData = JSON.parse(window.localStorage.getItem('firstData'))
let allData = JSON.parse(window.localStorage.getItem('allData'))
let spliceAllData =JSON.parse(window.localStorage.getItem('spliceAllData'))
let response =JSON.parse(window.localStorage.getItem('response'))

// 处理老数据
sortFn(null,response)

var contentBox1=''
console.log(response,'response')
if(response===null||response.length===0){
  getData()
}else{
  //从缓存拿数据渲染页面
  getPage(index)
}

function sortFn(sortList,res){
  try{
    if(!sortList){
     try{
       const s1 = localStorage.getItem('sortList')
       sortList = JSON.parse(s1)
     }catch (e){
       sortList = []
     }
    }else{
      localStorage.setItem('sortList',JSON.stringify(sortList))
    }
    if(!res){
      res = JSON.parse(window.localStorage.getItem('response'))
    }
    res.forEach(i=>{
      let idx = sortList.indexOf(i.id+'')
      if(idx!=-1){
        i.sort = idx
      }
    })
    const response = res.sort((t,e)=>t.sort-e.sort)
    window.localStorage.setItem('response',JSON.stringify(response))
    return response
  }catch (e){
    return []
  }
}


function getData(){
  index++
  $.ajax({
    url: 'http://api.dan520.vip/api/protal-groups/all',
    type: 'get',
    data: {},
    success: function(res) {
      console.log(res);
      let allData =[]
      let firstData =[]
       res.data.forEach(item=>{
         allData.push(...item.protal_items)
         firstData.push(item)
      })
      console.log(allData,firstData)
      window.localStorage.setItem('allData',JSON.stringify(allData)) //子集
      window.localStorage.setItem('firstData',JSON.stringify(firstData)) //父级
      sortFn(null,res.data)
      // window.localStorage.setItem('response',JSON.stringify(res.data)) //父子集

      let locAllData=JSON.parse( window.localStorage.getItem('allData'))
      if(spliceAllData===null||spliceAllData.length===0){
        spliceAllData= locAllData.slice(0,5)
        window.localStorage.setItem('spliceAllData',JSON.stringify(spliceAllData))
      }else{
      }
      getPage()
    }
  })
}
//渲染页面
function getPage(){
  const content = document.getElementById('scrollcontent')
  // const dutyCustomItem = document.getElementById('duty-custom-item')
  const contentBox = document.getElementById('content-box')
  //右侧任你创造
  setRn()
  //右侧内容
  var str1=''
  var str2=''
  var str3=''
  for (let i=0;i<response.length;i++){
    str1 +=  `<div class="row duty-item" data-id="${response[i].id}">
                <div class="col-md-12">
                    <div id="row-${i}" class="anchor-link"></div>
                    <strong class="duty-item-name">  <img src="${window.$base_url+response[i].logo.url}" alt="" height='14' width='14'/> ${response[i].name}</strong>
                </div>
            <div class="col-md-12 two-list-box">
                  <div class="row">`
    str2=''
    for (let j=0;j<response[i].protal_items.length;j++){
      if(response[i].protal_items[j].logo==null){
        response[i].protal_items[j].logo={}
        response[i].protal_items[j].logo.url=''
      }
      str2 += `<div class="col-md-3 col-sm-4 col-xs-6">
                            <ul  class="duty-card">
                               <div class="modalBox" >`
      str3=''
      for (let k=0;k<response[i].protal_items[j].links.length;k++){
        if(response[i].protal_items[j].links[k].value==''){
          response[i].protal_items[j].links[k].value='javascript:;'
        }else{
          str3+=`                        
                              <a href="${response[i].protal_items[j].links[k].value}"  target="_blank">
                              ${response[i].protal_items[j].links[k].label}
                              </a>`
        }
      }
      str2+=str3
      str2+=
        `</div>
                                <div class="duty-card-tit">  
                                    <img  src="${window.$base_url+response[i].protal_items[j].logo.url}" alt="" height='30' width='30'/>  
                                        ${response[i].protal_items[j].name}
                                </div>
                                <div class="duty-card-des">${response[i].protal_items[j].remark}</div>
                            </ul>
                        </div>`
    }
    str1+=str2
    str1+=
      `</div>
                </div>
              </div>`
  }
  contentBox.innerHTML=  str1
if(index==0){
  setTimeout(()=>{
    getData()
  },1000)
}
  drag1(contentBox)
}
//任你创造页面
function setRn(){
  var strdutyCustom1=''
  var strdutyCustom2=''
  const dutyCustomItem = document.getElementById('duty-custom-item')
  // let spliceAllData =JSON.parse(window.localStorage.getItem('spliceAllData'))

  for (let j=0;j<spliceAllData.length;j++){
    if(spliceAllData[j].logo==null){
      spliceAllData[j].logo={}
      spliceAllData[j].logo.url=''
    }
    strdutyCustom1 += `<div class="col-md-3 col-sm-4 col-xs-6">
                            <ul  class="duty-card duty-card-del">
                                <div class="del-icon hide">
                                    <img src="./images/chahao.png" alt="">
                                </div>
                               <div class="modalBox modalBoxDel">`

    strdutyCustom2=''
    for (let k=0;k<spliceAllData[j].links.length;k++){
      strdutyCustom2+=`                        
                                <a href="${spliceAllData[j].links[k].value}"  target="_blank">
                                    ${spliceAllData[j].links[k].label}
                                </a>`
    }
    strdutyCustom1+=strdutyCustom2
    strdutyCustom1+=
      `</div>
                                <div class="duty-card-tit">  
                                    <img  src="${window.$base_url+spliceAllData[j].logo.url}" alt="" height='30' width='30'/>  
                                        ${spliceAllData[j].name}
                                </div>
                                <div class="duty-card-des">${spliceAllData[j].remark}</div>
                            </ul>
                        </div>`
  }
    var str = `<div id="rncj_sort">
                ${strdutyCustom1}
                </div>`
  dutyCustomItem.innerHTML =str +`<div class="col-md-3 col-sm-4 col-xs-6 add-xz">
                                                      <ul  class="duty-card">
                                                          <div class="duty-card-add" id="duty-card-add">
                                                          <i class="fa fa-plus"></i>
                                                             新增
                                                          </div>
                                                      </ul>
                                                 </div>`


  // 初始化按钮事件



}

//添加新增按钮事件  事件委托
$('body').on('click','#duty-card-add',function (){
  console.log(123)
  // 显示遮罩和对话框
  $('.wrap-dialog-lm').removeClass("hide");
  dialogBox( )
})


var sortable=''
function drag(){
  console.log(22222)
  let rncjSort = document.getElementById('rncj_sort')
    sortable = new Sortable(rncjSort, {
    sort: true,  // boolean 定义是否列表单元是否可以在列表容器内进行拖拽排序
    disabled: false, // boolean 定义是否此sortable对象是否可用，为true时sortable对象不能拖放排序等功能，为false时为可以进行排序，相当于一个开关；
      filter: ".add-xz",
    // 列表内元素顺序更新的时候触发
    onUpdate: function (/**Event*/evt) {
      // same properties as onEnd
      console.log(evt,'////')
      console.log(spliceAllData)
     const arr = swapArr(spliceAllData,evt.oldIndex,evt.newIndex)
      window.localStorage.setItem('spliceAllData',JSON.stringify(arr))
    },
  });
}
function drag1(contentBox){
  console.log(3333)
  contentBox1 = new Sortable(contentBox, {
    sort: true,  // boolean 定义是否列表单元是否可以在列表容器内进行拖拽排序
    dataIdAttr: 'data-id',
    disabled: false, // boolean 定义是否此sortable对象是否可用，为true时sortable对象不能拖放排序等功能，为false时为可以进行排序，相当于一个开关；
    // 列表内元素顺序更新的时候触发
    onUpdate: function (/**Event*/evt) {
      // same properties as onEnd
      // const list =[]
      // console.log(evt,'////')
      // const arr = swapArr(response,evt.oldIndex,evt.newIndex)
      // window.localStorage.setItem('response',JSON.stringify(arr))
      const sortList = contentBox1.toArray()
      sortFn(sortList)

    },
  });
}
//两个元素互换位置
function swapArr(arr,newIndex,oldIndex){
  arr[newIndex] = arr.splice(oldIndex, 1, arr[newIndex])[0];
  return arr;
}
//点击自定义按钮
$('#duty-custom-btn').click(function(){
  isFlag=!isFlag
  if(isFlag){
    showEdit() //开启
  }else{
    hideEdit() //关闭
  }
})
function showEdit(){
  for(let j = 0; j < modalBoxDel.length; j++){
    modalBoxDel[j].classList.add("noneOpacity"); //蒙层隐藏
    delIcon[j].classList.remove('hide') //删除按钮出来
    del(delIcon[j],j)
  }
  addXz[0].classList.add("showAdd")
  drag()
}
function hideEdit(){
  for(let j = 0 ; j < modalBoxDel.length ; j++){
    modalBoxDel[j].classList.remove("noneOpacity");
    delIcon[j].classList.add('hide')
  }
  addXz[0].classList.remove("showAdd")
  sortable.destroy();
}
//删除
function del(ele,index){
  console.log(ele,index)
    ele.onclick = function (e){
      console.log(e)
      spliceAllData.splice(index,1)
      console.log(spliceAllData)
      window.localStorage.setItem('spliceAllData',JSON.stringify(spliceAllData))
      setRn()
      showEdit()
  }
}
//销毁添加栏目的下拉
function delOption(){
  var obj1=document.getElementById('mySelect1');
  obj1.options.length=0;
  var obj2=document.getElementById('mySelect2');
  obj2.options.length=0;
}
//自定义 编辑模式
var txt1=''
var txt2=''
var twoList = []
var resList = []
//第一个下拉框事件
$('#mySelect1').on('change',function (){
  var obj2=document.getElementById('mySelect2');
  obj2.options.length=0;
  var val1 = document.getElementById('mySelect1').value
  var item  = firstData.find(item=>item.id == val1)
  var list = item.protal_items
  list = list.filter(item=>!spliceAllData.some(i=>i.id==item.id))
  console.log(list,'list')
  setData(list)
})

//初始化新增弹框数据
function dialogBox(yesCallback, noCallback){
  delOption()
  // 显示遮罩和对话框
  $('.wrap-dialog-lm').removeClass("hide");
  console.log(allData)
  $("#mySelect1").append((`<option value="" disabled selected style="display:none;">请选择</option>`))
  for(var i=0;i<firstData.length;i++){
    var option=document.createElement("option");
    $("#mySelect1").append(('<option value='+firstData[i].id+'>'+firstData[i].name+'</option>'));
  }
  setData(resList)

}
function setData(resList){
  $("#mySelect2").append((`<option value="" disabled selected style="display:none;">请选择</option>`))
  for(var i=0;i<resList.length;i++){
    var option=document.createElement("option");
    $("#mySelect2").append(('<option value='+resList[i].id+'>'+resList[i].name+'</option>'));
  }
}

// 确定按钮
$('#confirm1').click(function(){
  console.log('q确定')
  console.log("confirmed");
  var val1 = document.getElementById('mySelect1').value
  var val2 = document.getElementById('mySelect2').value

  console.log(val1,txt1)
  if(val1===''||val2===''){
    alert('请选择')
  } else{
    for (var i=0;i<allData.length;i++){
      if(val2==allData[i].id){
        spliceAllData.push(allData[i])
      }
    }
    let map = new Map();
    for (let item of spliceAllData) {
      map.set(item.id, item);
    }
    const arr = [...map.values()];
    console.log(arr)
    // spliceAllData.push({id:val1,name:txt1})
    window.localStorage.setItem('spliceAllData',JSON.stringify(arr))
    $('.wrap-dialog-lm').addClass("hide");
    setRn()
    showEdit()
  }
});
// 取消按钮
$('#cancel1').click(function(){
  $('.wrap-dialog-lm').addClass("hide");
  delOption()
  console.log("canceled");
});

