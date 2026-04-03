// 获取header区域文字图标
// logo
let logo = document.getElementById('logoA')
logo.onmouseover = function(){
    logo.title = '当前为主页';
}

// 添加功能
// 添加与显示
let add = document.getElementById('add')
let content = document.querySelector('.content')
let table = document.getElementsByTagName('table')[0]
add.onmouseover = function(){
    add.title = '添加数据'
}
let area = document.querySelector('.content-left');
add.onclick = function(){
    area.style.display = 'block';
    content.style.width = '1000px';
    table.style.width = '1000px';
}
add.ondblclick = function(){
    area.style.display = 'none';
    content.style.width = '';
    table.style.width = '';
}

let arr = [{
    username:'小米',
    sno:12345678901,
    book:'云间有个小卖部',
    startTime:'2026-03-02',
    endTime:'2026-04-02'
}]

function getInfo(){
    let tbody = document.querySelector('tbody')
    tbody.innerHTML = '';
    arr.forEach((item,index)=>{
        let tr = document.createElement('tr')
        tr.innerHTML = `
            <tr>
                <td><input type="checkbox" class="item-check"></td>
                <td>${item.username}</td>
                <td>${item.sno}</td>
                <td>${item.book}</td>
                <td>${item.startTime}</td>
                <td>${item.endTime}</td>
                <td>
                    <a href="javascript:void(0)" class="a01" onclick='insertItem(${index})'>修改</a>
                    <span>|</span>
                    <a href="javascript:void(0)" class="a02" onclick='deleteItem(${index})'>删除</a>
                </td>
            </tr>
        `;
        tbody.appendChild(tr);
    })
}

// 新增与修改
let btn = document.getElementById('btn')
btn.onclick =  function(){
    // 修改变量声明
    let indexEI = document.querySelector('.currentInsertIndex');
    let index = Number(indexEI.value);
    // 表单信息填写
    let username = document.querySelector('.username').value.trim()
    let sno = +document.querySelector('.sno').value.trim()
    let book = document.querySelector('.book').value.trim()
    let startTime = document.querySelector('.startTime').value.trim()
    let endTime = document.querySelector('.endTime').value.trim()
    // 验证
    if(!username || !sno || !book || !startTime || !endTime){
        alert('请填写完整信息！');
        document.querySelector('.username').value='';
        document.querySelector('.sno').value='';
        document.querySelector('.book').value='';
        document.querySelector('.startTime').value='';
        document.querySelector('.endTime').value='';
        document.querySelector('.currentInsertIndex').value = '-1';
        return;
    }
    if(new Date(startTime)>new Date(endTime)){
        alert('时间逻辑错误：借走时间不能晚于归还时间')
        document.querySelector('.startTime').value='';
        document.querySelector('.endTime').value='';
        return;
    }
    // 新增后表单数据清空
    document.querySelector('.username').value='';
    document.querySelector('.sno').value='';
    document.querySelector('.book').value='';
    document.querySelector('.startTime').value='';
    document.querySelector('.endTime').value='';
    getInfo();

    // 修改功能处理
    const newData = {
        username:username,
        sno:sno,
        book:book,
        startTime:startTime,
        endTime:endTime
    }
    // 当index为-1时表示新增数据，else为修改数据
    if(index === -1){
        arr.unshift(newData);
    }else{
        arr[index]=newData;
    }
    getInfo();
    // 修改后表单数据清空
    document.querySelector('.username').value='';
    document.querySelector('.sno').value='';
    document.querySelector('.book').value='';
    document.querySelector('.startTime').value='';
    document.querySelector('.endTime').value='';
    document.querySelector('.currentInsertIndex').value = '-1';
}

// 修改
function insertItem(index){
    area.style.display = 'block';
    content.style.width ='1000px';
    table.style.width = '1000px';
    // 把当前要修改的内容存放到隐藏框里
    document.querySelector('.currentInsertIndex').value = index;
    const items = arr[index];
    document.querySelector('.username').value=items.username;
    document.querySelector('.sno').value=items.sno;
    document.querySelector('.book').value=items.book;
    document.querySelector('.startTime').value=items.startTime;
    document.querySelector('.endTime').value=items.endTime;

    // 导入后表单收起
    btn.addEventListener('click',function(){
        area.style.display = 'none';
        content.style.width = '';
        table.style.width = '';
    })
}

window.onload = getInfo;
// 删除
function deleteItem(index){
    if(confirm('确定要删除这条数据吗？')){
        arr.splice(index,1);
        getInfo();
    }
}
// 全选
let delIcon = document.getElementById('delIcon')
delIcon.onmouseover = function(){
    delIcon.title = '全选删除';
    let itemChecks = document.querySelectorAll('.item-check');
    itemChecks.forEach(cb=>cb.checked=true)
}
delIcon.onmouseleave = function(){
    let itemChecks = document.querySelectorAll('.item-check');
    itemChecks.forEach(cb=>cb.checked=false);
}
// 点击时删除所有数据
function delAll(){
    // 获取所有复选框
    let itemChecks = document.querySelectorAll('.item-check');
    // 筛选出所有选中的复选框
    let checkedItems = Array.from(itemChecks).filter(cb=>cb.checked);
    // 提示用户是否删除
    if(confirm(`是否确定要删除选中的${checkedItems.length}条数据吗？`)){
        // 倒序删除,避免索引混乱
        checkedItems.reverse().forEach(cb=>{
            // 找到当前复选框所在行
            let tr =cb.closest('tr');
            // 获取该行的索引
            let index = Array.from(tr.parentElement.children).indexOf(tr);
            // 从数组中删除对应的数据行
            arr.splice(index,1);
        })
    }
    localStorage.removeItem('libraryData')
    getInfo();
}
// 查询
let find = document.getElementById('find')
find.onmouseover = function(){
    find.title = '查询数据'
}
find.onclick = function(){
    let targetSno = prompt('请输入要查询的学生学号：');
    let found = false;
    if(!targetSno) return;
    if(!targetSno||isNaN(Number(targetSno))){
        alert('请正确输入(必须为纯数字)！！！')
        return;
    }
    let table = document.querySelector('table');
    let rows = table.querySelectorAll('tbody tr');
    rows.forEach(row=>{
        let secondSno = row.querySelector('td:nth-child(3)');
        if(secondSno && secondSno.textContent.trim()===targetSno.trim()){
            row.style.backgroundColor = 'pink';
            found = true;
        }else{
            row.style.backgroundColor = '';
        }
    });
    if(!found){
        alert(`未找到学号为${targetSno}的借阅记录`)
    }
}

// 保存
window.onload = function(){
    let savedData = localStorage.getItem('libraryData');
    if(savedData){
        getInfo();
        arr = JSON.parse(savedData);
    }else{
        arr = [{
            username:'小米',
            sno:12345678901,
            book:'云间有个小卖部',
            startTime:'2026-03-02',
            endTime:'2026-04-02'
        }];
        localStorage.setItem('libraryData',JSON.stringify(arr));
    }
    getInfo()
}

let save = document.getElementById('save')
save.onmouseover = function(){
    save.title = '保存';
}
save.onclick = function(){
    localStorage.setItem('libraryData',JSON.stringify(arr));
    alert('已保存！');
}


// localStorage.removeItem('libraryData')





