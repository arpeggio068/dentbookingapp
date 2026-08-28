let disabledDaysArray = [];
let gName = "", gTel = "", gDepartment = "", gInsit = "", gNote = "";
const tel_every_year = "064-9085153"

//------------------------------------------------------------------------------------------// 
//----------------Loading and Util Function             ------------------------------------//
//------------------------------------------------------------------------------------------//   
  function loadingStart(){
      document.getElementById("loading").classList.remove("invisible");
      
  }
       
  function loadingEnd(){
      document.getElementById("loading").classList.add("invisible");
     
  }  

  function phoneFormat(input) {//returns (###) ###-####
          input = input.replace(/\D/g,'');
          let size = input.length;
          if (size>3) {input=input.slice(0,3)+"-"+input.slice(3,10)}
          
          return input;
  } 
  
  function trim_text(el) {
    el.value = el.value.
    replace(/(^\s*)|(\s*$)/gi, ""). // removes leading and trailing spaces
    replace(/[ ]{2,}/gi, " "). // replaces multiple spaces with one space
    replace(/\n +/, "\n"); // Removes spaces after newlines
    return;
  }

  function letGoTrim(){
    $(function(){
      $("textarea").change(function(){
        trim_text(this);
      });

      $("input").change(function(){
        trim_text(this);
      });
    });
  }

  function convertDateStr(dateStr){
    const str = dateStr.split("/")[2]+"/"+dateStr.split("/")[1]+"/"+dateStr.split("/")[0]
    return str
  }

  function checkLeapYears(input){  
    year = parseInt(input); 
    if(year % 400 == 0 || (year % 100 != 0 && year % 4 == 0)){      
      return true;      
    }else{
          return false;      
         }  
  }

  function isInt(n){
    return n != "" && !isNaN(n) && Math.round(n) == n;
  }

  function isFloat(n){
    return n != "" && !isNaN(n) && Math.round(n) != n;
  }


async function api(url, options = {}) {

    const response = await fetch(url, options);

    if (!response.ok) {

        throw new Error(
            `${response.status} ${response.statusText}`
        );

    }

    return await response.json();

}

function getTokenFromUrl() {
    return new URLSearchParams(window.location.search).get("id") || "";  
}
  
//------------------------------------------------------------------------------------------// 
//----------------Loading and Util Function             ------------------------------------//
//------------------------------------------------------------------------------------------//   
  



  
//-----------------------------------------------------------------------------------//
//---------------Input/ Date Input Configurating Function----------------------------//
//-----------------------------------------------------------------------------------//
 

  function populateWords(words){         
   
     $("#department").autocomplete({
        source: words
      });
  }  

  function populateDates(disabledDays,firstDate){ 
    const firstDt = new Date(firstDate) >= new Date(addDayToCurrentDate(3)) ? new Date(firstDate) : 3;
    
    const results = disabledDays.map(d=>new Date(d).toDateString());
    const disabledSet = new Set(results);
    const $dateInput = $("#datepicker");

    const datepickerOptions = {
      minDate:firstDt,
      maxDate:+75,
      dateFormat:"d/m/yy",
      dayNamesMin:["อา","จ","อ","พ","พฤ","ศ","ส"],
      monthNames:["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"],
      beforeShowDay:function(date){
        return [!disabledSet.has(date.toDateString()) && ![0,6].includes(date.getDay())];
      }
    };

    if($dateInput.hasClass("hasDatepicker")){
      $dateInput.datepicker("option",datepickerOptions);
      $dateInput.datepicker("refresh");
    }else{
      $dateInput.datepicker(datepickerOptions);
    }     
    
    
    disabledDays.forEach(function(r){
      let date = new Date(r).getDate();
      let month = new Date(r).getMonth() +1;
      let year = new Date(r).getFullYear();
      let strDate = date+"/"+month+"/"+year
      disabledDaysArray.push(strDate)
    })
    //disabledDaysArray.push('29/12/2022')    
    loadingEnd();     
  } 


//-----------------------------------------------------------------------------------//
//---------------Check Validate Function                 ----------------------------//
//-----------------------------------------------------------------------------------//
 

  function validate() {
    const fieldsToValidate = document.querySelectorAll(
      "#userform input, #userform textarea, #userform select"
    );

    let isValid = true;

    fieldsToValidate.forEach(function (el) {
      const valid = el.checkValidity();

      el.classList.toggle("is-invalid", !valid);
      el.classList.toggle("is-valid", valid);

      if (!valid) {
        isValid = false;
      }
    });

    return isValid;
  }
  

  function addDayToCurrentDate(days){
    let currentDate = new Date();
    return new Date(currentDate.setDate(currentDate.getDate() + days)).setHours(0,0,0,0);
  } 


/*
  function checkDateFormat(){
    let chooseDate = document.getElementById('datepicker').value;
    let dayFormat = chooseDate.split('/');
    let date = dayFormat[0];
    let month = dayFormat[1];
    let year = dayFormat[2];
    let thisYear = new Date().getFullYear();
    let numberDaysBefore = new Date(addDayToCurrentDate(3));
    const max_day = 75
    let maxDayDaysBefore = new Date(addDayToCurrentDate(max_day));
    let userDate = new Date(convertDateStr(chooseDate));    
    let time = document.getElementById('time').value.trim();   
    
    if(dayFormat.length != 3 || isFloat(date) || isFloat(month) || isFloat(year) ){
         Swal.fire({
                     position: 'center',
                     icon: 'error',
                     title: 'รูปแบบวันที่ไม่ถูกต้อง โปรดเลือกจากปฏิทินเท่านั้น!'
                     
                  })
        
         chooseDate = "";
      return false;
    }

    if((Number(date) < 10 && date.length > 1) || (Number(month) < 10 && month.length > 1) || (year.length != 4)){
         Swal.fire({
                     position: 'center',
                     icon: 'error',
                     title: 'รูปแบบวันที่ไม่ถูกต้อง โปรดเลือกจากปฏิทินเท่านั้น!'
                     
                  })
        
         chooseDate = "";
      return false;
    }

    if(disabledDaysArray.includes(chooseDate)){
         Swal.fire({
                     position: 'center',
                     icon: 'error',
                     title: 'ตรงกับวันหยุด โปรดเลือกจากปฏิทินเท่านั้น!'
                     
                  })         
        
        chooseDate = "";
      return false;
    }

    if(date <1 || date > 31 || month < 1 || month > 12 || year > thisYear+1){
         Swal.fire({
                     position: 'center',
                     icon: 'error',
                     title: 'รูปแบบวันที่ไม่ถูกต้อง โปรดเลือกจากปฏิทินเท่านั้น!'
                     
                  })  
        
        chooseDate = "";
      return false;
    }

    if(checkLeapYears(year) === true && month == 2 && date > 29 || month == 4 && date == 31 || 
            checkLeapYears(year) === false && month == 2 && date > 28 ||  month == 6 && date == 31 ||
            month == 9 && date == 31  || month == 11 && date == 31){ 
              Swal.fire({
                     position: 'center',
                     icon: 'error',
                     title: 'รูปแบบวันที่ไม่ถูกต้อง โปรดเลือกจากปฏิทินเท่านั้น!'
                     
                  })                 
              
        chooseDate = "";     
      return false;
    }
    
    if(userDate < numberDaysBefore || userDate > maxDayDaysBefore){
         Swal.fire({
                     position: 'center',
                     icon: 'error',
                     title: 'โปรดจองนัดล่วงหน้าอย่างน้อย 3 วัน และไม่เกิน ' + max_day +" วัน"
                     
                  })      
        
        chooseDate = "";
      return false;
    }

    if(userDate.getDay() == 0  || userDate.getDay() == 6){
          Swal.fire({
                     position: 'center',
                     icon: 'error',
                     title: 'งดนัดวันเสาร์ อาทิตย์!'
                     
                  })   
        
       chooseDate = "";
      return false;
    }

    if(time.length == 0){
         document.getElementById("display_error").innerHTML = "โปรดเลือกเวลานัด!";
         document.getElementById("display_error").style = "color:red";
         setTimeout(function(){
           document.getElementById("display_error").innerHTML = "";
           //document.getElementById("display_error").style = "color:green";
         },5000);
         
      return false;
    }   

       
    return true;
  
    
  }
*/

function checkDateFormat(){
  const dateInput = document.getElementById("datepicker");
  const timeInput = document.getElementById("time");
  const displayError = document.getElementById("display_error");
  const chooseDate = dateInput.value.trim();
  const time = timeInput.value.trim();
  const maxDay = 75;

  function showDateError(message){
    dateInput.value = "";
    dateInput.classList.add("is-invalid");
    Swal.fire({
      position: "center",
      icon: "error",
      title: message,
      confirmButtonText: "ตกลง"
    });
    return false;
  }

  dateInput.classList.remove("is-invalid");
  timeInput.classList.remove("is-invalid");

  // ยอมรับเฉพาะ d/m/yyyy เช่น 1/9/2026 และ 15/10/2026
  const dateMatch = chooseDate.match(/^([1-9]|[12]\d|3[01])\/([1-9]|1[0-2])\/(\d{4})$/);
  if(!dateMatch){
    return showDateError("รูปแบบวันที่ไม่ถูกต้อง โปรดเลือกจากปฏิทินเท่านั้น!");
  }

  const day = Number(dateMatch[1]);
  const month = Number(dateMatch[2]);
  const year = Number(dateMatch[3]);
  const userDate = new Date(year, month - 1, day);
  userDate.setHours(0,0,0,0);

  // ป้องกันวันที่ไม่มีจริง เช่น 31/2/2026 หรือ 31/4/2026 รวมถึง leap year
  if(userDate.getDate() !== day || userDate.getMonth() !== month - 1 || userDate.getFullYear() !== year){
    return showDateError("วันที่ไม่ถูกต้อง โปรดเลือกจากปฏิทินเท่านั้น!");
  }

  const today = new Date();
  today.setHours(0,0,0,0);

  const minimumDate = new Date(today);
  minimumDate.setDate(minimumDate.getDate() + 3);

  const maximumDate = new Date(today);
  maximumDate.setDate(maximumDate.getDate() + maxDay);

  if(year > today.getFullYear() + 1){
    return showDateError("ปีที่เลือกไม่ถูกต้อง โปรดเลือกจากปฏิทินเท่านั้น!");
  }

  if(disabledDaysArray.includes(chooseDate)){
    return showDateError("ตรงกับวันหยุดหรือวันที่งดให้บริการ โปรดเลือกวันอื่น!");
  }

  if(userDate < minimumDate || userDate > maximumDate){
    return showDateError(`โปรดจองนัดล่วงหน้าอย่างน้อย 3 วัน และไม่เกิน ${maxDay} วัน`);
  }

  if(userDate.getDay() === 0 || userDate.getDay() === 6){
    return showDateError("งดนัดวันเสาร์และวันอาทิตย์!");
  }

  if(!time){
    displayError.textContent = "โปรดเลือกเวลานัด!";
    displayError.className = "mb-3 text-danger";
    timeInput.classList.add("is-invalid");
    timeInput.focus();

    setTimeout(function(){
      displayError.textContent = "";
      displayError.className = "mb-3";
    },5000);

    return false;
  }

  displayError.textContent = "";
  displayError.className = "mb-3";
  return true;
}



  function clearValidationState() {
    const fields = document.querySelectorAll(
      "#userform input, #userform textarea, #userform select"
    );

    fields.forEach(function (el) {
      el.classList.remove("is-invalid", "is-valid");
    });
  }


  function showInvalidField(id) {
    const el = document.getElementById(id);
    if (!el) return;

    el.classList.add("is-invalid");
    el.classList.remove("is-valid");
  }


  function setDisplayError(message, type) {
    const displayError = document.getElementById("display_error");

    displayError.textContent = message;
    displayError.className = type === "success"
      ? "text-success mb-3"
      : "text-danger mb-3";
  }


  function clearDisplayError(delay) {
    setTimeout(function () {
      const displayError = document.getElementById("display_error");
      displayError.textContent = "";
      displayError.className = "mb-3";
    }, delay || 5000);
  }

//-----------------------------------------------------------------------------------//
//---------------Check Validate Function                 ----------------------------//
//-----------------------------------------------------------------------------------//

  function resetTimeOption(){
    const dateStr = $('#datepicker').val()
    const day = new Date(convertDateStr(dateStr)).getDay()
    let optionHTML = ""      
    if(day === 1 || day === 4){
      optionHTML = `
        <option disabled selected value="">เลือกเวลา</option>
        <option value="8:30">8:30</option>
        <option value="9:00">9:00</option>
        <option value="9:30">9:30</option>
        <option value="10:00">10:00</option>
        <option value="11:00">11:00</option>
        <option value="13:00">13:00</option>
        <option value="13:05">13:05</option>
        <option value="13:10">13:10</option>
        <option value="14:00">14:00</option>
        <option value="14:05">14:05</option>
        <option value="14:10">14:10</option>
      `
    }
    else if(day === 5){
       optionHTML = `
        <option disabled selected value="">เลือกเวลา</option>
        <option value="8:30">8:30</option>
        <option value="9:00">9:00</option>
        <option value="9:30">9:30</option>
        <option value="10:00">10:00</option>
        <option value="11:00">11:00</option>        
      `
    }
    else{
      optionHTML = `
        <option disabled selected value="">เลือกเวลา</option>       
        <option value="13:00">13:00</option>
        <option value="13:10">13:10</option>
        <option value="14:00">14:00</option>
        <option value="14:10">14:10</option>
      `
    }
    

    document.getElementById('time').innerHTML = optionHTML;
    
  }


function setTimeSelector(timeArray){
  const bookedTimes = new Set(
    Array.isArray(timeArray)
      ? timeArray.map(time => String(time).trim())
      : []
  );

  document.querySelectorAll("#time option").forEach(option => {
    if(bookedTimes.has(option.value.trim())) option.remove();
  });

  const pM = new Set([
    "13:00","13:05","13:10","13:30","14:00",
    "14:05","14:10","14:30","15:00"
  ]);

  const bookedPmCount = [...bookedTimes]
    .filter(time => pM.has(time))
    .length;

  if(bookedPmCount === pM.size){
    Swal.fire({
      position: "center",
      icon: "warning",
      title: "ไม่มีคิวนัดช่วงบ่าย!",
      timer: 2000
    });
  }

  setDisplayError("โปรดเลือกเวลานัด!", "danger");
  clearDisplayError(3000);

  document.getElementById("save-btn").disabled = false;
  document.getElementById("time").disabled = false;
}

async function afterDatePickerChange(){
  resetTimeOption();

  const saveBtn = document.getElementById("save-btn");
  const timeSelect = document.getElementById("time");
  const datepicker = document.getElementById("datepicker");
  const displayError = document.getElementById("display_error");

  saveBtn.disabled = true;
  timeSelect.disabled = true;
  clearInvalidFeedback();

  const userdate = datepicker.value;

  if(!checkPersonal()){
    showInvalidPersonal();
    showError("โปรดกรอกข้อมูลส่วนตัวให้เสร็จก่อนเลือกวันนัด!");
    clearDatepicker();
    return;
  }

  if(!isTelValid()){
    showInvalidField("tel");
    showError("รูปแบบเบอร์โทรไม่ถูกต้อง!");
    clearDatepicker();
    return;
  }

  displayError.textContent = "ค้นหาคิวนัด โปรดรอสักครู่...";
  displayError.className = "text-success mb-3";

  await callFullTime(userdate, {
    saveBtn,
    timeSelect,
    datepicker,
    displayError
  });
}




  function checkPersonal() {
    const requiredIds = ["name", "tel", "department", "insit"];

    return requiredIds.every(function (id) {
      const el = document.getElementById(id);
      return el && el.checkValidity();
    });
  }

  function isTelValid() {
    const tel = document.getElementById("tel");
    return tel && tel.checkValidity();
  }

  function showInvalidPersonal() {
    const requiredIds = ["name", "tel", "department", "insit"];

    requiredIds.forEach(function (id) {
      const el = document.getElementById(id);

      if (el && !el.checkValidity()) {
        el.classList.add("is-invalid");
      } else if (el) {
        el.classList.remove("is-invalid");
        el.classList.add("is-valid");
      }
    });
  }

  function showInvalidField(id) {
    const el = document.getElementById(id);

    if (!el) return;

    el.classList.add("is-invalid");
    el.classList.remove("is-valid");
  }

  function clearInvalidFeedback() {
    const fields = ["name", "tel", "department", "insit", "datepicker", "time"];

    fields.forEach(function (id) {
      const el = document.getElementById(id);

      if (!el) return;

      el.classList.remove("is-invalid");
      el.classList.remove("is-valid");
    });
  }

  function clearDatepicker() {
    document.getElementById("datepicker").value = "";
  }

  function showError(message) {
    Swal.fire({
      position: "center",
      icon: "error",
      title: message
    });
  }  





  function showSubmitError(message) {
    Swal.fire({
      position: "center",
      icon: "error",
      title: "เกิดข้อผิดพลาด",
      text: message
    });

    setDisplayError(
      message,
      "danger"
    );

    clearDisplayError(10000);
  }


  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  } 

  function clearFields(fields){
     fields.forEach(function(fields){
       var el = document.getElementById(fields);
       el.value = "";    
     });  
  } 

  function convertDateStr(str){
    return str.split('/')[2]+"/"+str.split('/')[1]+"/"+str.split('/')[0]
  } 

//-----------------------------------------------------------------------------------------------/// 




//---------------------- call api func ------------------------------------------------------------------------

async function setAddViewInit(){    

    const webId = getTokenFromUrl()

    if (!webId) {
      Swal.fire({
        position: 'center',
        icon: 'error',
        title: 'ข้อมูล Web ไม่ถูกต้อง',
        text: 'ไม่พบข้อมูล Web ID',
        confirmButtonText: 'ตกลง'
      });

      loadingEnd()

      return;
    }    
    
    try {
    const fd = new FormData();

    fd.append('action', 'onLoadDom');
    fd.append('data', JSON.stringify({id:webId}));

    const res = await api(mainUrl, {
      method: 'POST',
      redirect: 'follow',
      mode: 'cors',
      body: fd
    });

    // console.log('delete holiday response:', res);

    if (!res) {
      throw new Error('ไม่พบข้อมูลตอบกลับจากระบบ');
    }

    if (res.status === 'token_error') {
      await Swal.fire({
        position: 'center',
        icon: 'error',
        title: 'ข้อมูล Web ID ไม่ถูกต้อง',
        text: res.message || 'โปรดตรวจสอบ Web link',
        confirmButtonText: 'ตกลง'
      });

      return;
    }

    if (res.status !== 'success') {
      throw new Error(
        res.message || 'พบข้อผิดพลาดจาก API'
      );
    }

    
    populateDates(res.disabledDays, res.firstDate)
    populateWords(res.department)
    const p_str = `ติดต่อกลุ่มงานทันตกรรม โทร (053) 791206 ต่อ 313 หรือโทร  ${tel_every_year}`    
    $("#p_str").html(p_str); 
    

  } catch (error) {
    console.error('setAddViewInit error:', error);

    await Swal.fire({
      position: 'center',
      icon: 'error',
      title: 'โหลดข้อมูลเริ่มต้นไม่สำเร็จ',
      text: error.message || 'เกิดข้อผิดพลาดในการโหลดข้อมูลเริ่มต้น',
      confirmButtonText: 'ตกลง'
    });

  } finally {
    loadingEnd();
   
  }

}


async function callFullTime(userDate, elements){
  const {saveBtn, timeSelect, datepicker, displayError} = elements;
  const webId = getTokenFromUrl();

  if(!webId){
    saveBtn.disabled = true;
    timeSelect.disabled = true;
    datepicker.value = "";
    displayError.textContent = "";

    await Swal.fire({
      position: "center",
      icon: "error",
      title: "ข้อมูล Web ไม่ถูกต้อง",
      text: "ไม่พบข้อมูล Web ID",
      confirmButtonText: "ตกลง"
    });
    return false;
  }

  try{
    const fd = new FormData();
    fd.append("action", "callFullTime");
    fd.append("data", JSON.stringify({id:webId, date:userDate}));

    const res = await api(mainUrl, {
      method: "POST",
      redirect: "follow",
      mode: "cors",
      body: fd
    });

    if(!res) throw new Error("ไม่พบข้อมูลตอบกลับจากระบบ");

    if(res.status === "token_error"){
      saveBtn.disabled = true;
      timeSelect.disabled = true;
      datepicker.value = "";
      displayError.textContent = "";

      await Swal.fire({
        position: "center",
        icon: "error",
        title: "ข้อมูล Web ID ไม่ถูกต้อง",
        text: res.message || "โปรดตรวจสอบ Web link",
        confirmButtonText: "ตกลง"
      });
      return false;
    }

    if(res.status !== "success"){
      throw new Error(res.message || "ระบบไม่สามารถค้นหาคิวนัดได้");
    }

    setTimeSelector(Array.isArray(res.booked_time) ? res.booked_time : []);
    return true;
  }catch(error){
    console.error("callFullTime func error:", error);

    
    datepicker.value = "";
    displayError.textContent = "เกิดข้อผิดพลาดในการค้นหาคิวนัด กรุณาลองใหม่อีกครั้ง";
    displayError.className = "text-danger mb-3";

    await Swal.fire({
      position: "center",
      icon: "error",
      title: "ค้นหาคิวนัดไม่สำเร็จ",
      text: error.message || "กรุณาลองใหม่อีกครั้ง",
      confirmButtonText: "ตกลง"
    });

    return false;

  }finally{
    console.log("callFullTime func end");
  }
}



async function afterButtonClick(event) {
    event.preventDefault();
    clearValidationState();

    const webId = getTokenFromUrl()
    if(!webId){
      await Swal.fire({
        position: "center",
        icon: "error",
        title: "ข้อมูล Web ไม่ถูกต้อง",
        text: "ไม่พบข้อมูล Web ID",
        confirmButtonText: "ตกลง"
      });
      return
    }

    if (!checkDateFormat()) {
      return;
    }

    if (!validate()) {
      Swal.fire({
        position: "center",
        icon: "error",
        text: "โปรดระบุข้อมูลที่จำเป็นให้ครบ และกดยอมรับเงื่อนไขการจองคิว",
        timer: 5000

      });
      setDisplayError("โปรดระบุข้อมูลที่จำเป็นให้ครบ และกดยอมรับเงื่อนไขการจองคิว", "danger");
      clearDisplayError(10000);      

      return;
    } 
    

    const saveButton = document.getElementById("save-btn")

    saveButton.disabled = true;

    setDisplayError("กำลังบันทึกข้อมูล...", "success");
    loadingStart();

    //const dentist = "staff-3";
    
    const hn = "authen";
    const name = document.getElementById("name");    
    const date = document.getElementById("datepicker");
    const time = document.getElementById("time");
    const tel = document.getElementById("tel");
    const department = document.getElementById("department");
    const insit = document.getElementById("insit");   
    const duration = 1; 
    const note = document.getElementById("note");    
    const acknowledgeWarning = document.getElementById("acknowledgeWarning");
    const checkTxt = acknowledgeWarning && acknowledgeWarning.checked ? "yes" : "no";        

    const obj = {
      id:webId,
      hn: hn,
      name: name.value,
      //dentist: dentist,
      date: date.value,
      time: time.value,
      tel: tel.value,
      department: department.value,
      insit: insit.value,      
      duration: duration,      
      note: note.value,      
      checkTxt: checkTxt
    };

    try{
      const fd = new FormData();
      fd.append("action", "addRecord");
      fd.append("data", JSON.stringify(obj));

      const res = await api(mainUrl, {
        method: "POST",
        redirect: "follow",
        mode: "cors",
        body: fd
      });

      if(!res) throw new Error("ไม่พบข้อมูลตอบกลับจากระบบ");

      if(res.status === "token_error"){        

        await Swal.fire({
          position: "center",
          icon: "error",
          title: "ข้อมูล Web ID ไม่ถูกต้อง",
          text: res.message || "โปรดตรวจสอบ Web link",
          confirmButtonText: "ตกลง"
        });
        return 
      }

      if(res.status !== "success"){
        throw new Error(res.message || "ระบบไม่สามารถบันทึกข้อมูลได้");
      }

      afterUserSubmit(res, obj)
      
    }catch(error){
      console.error("afterButtonClick func error:", error);
      
      await Swal.fire({
        position: "center",
        icon: "error",
        title: "พบข้อผิดพลาดในการบันทึก",
        text: error.message || "กรุณาลองใหม่อีกครั้ง",
        confirmButtonText: "ตกลง"
      });

      
    }finally{
      console.log("afterButtonClick func end");
      loadingEnd()
      saveButton.disabled = false;
    }
}


function afterUserSubmit(returnObj, rowData) {
    try {
      if (returnObj.message === "add_record_success") {
        Swal.fire({
          position: "center",
          icon: "success",
          html:
            '<div style="font-size:20px;color:green;">' +
              'บันทึกข้อมูลสำเร็จ โปรดจับภาพหน้าจอนี้ไว้' +
            '</div>' +
            '<div style="font-size:17px;color:black;">' +
              "ชื่อ " + escapeHtml(rowData.name) +
              " นัดวันที่ " + escapeHtml(rowData.date) +
              " เวลา " + escapeHtml(rowData.time) + " น." +
            "</div>",
          timer: 100000
        });

        populateDates(returnObj.disabledDays, returnObj.firstDate)

        setDisplayError(
          "บันทึกข้อมูลสำเร็จ!",
          "success"
        );

        clearDisplayError(10000);

        resetUserForm()

      } else if (returnObj.message === "add_record_found_fullQ") {
        Swal.fire({
          position: "center",
          icon: "error",
          html:
            '<div style="font-size:20px;color:red;">' +
              'เวลาที่ท่านเลือกคิวเต็มแล้ว โปรดเลือกใหม่' +
            '</div>'
        });

        populateDates(returnObj.disabledDays, returnObj.firstDate)

        $('#datepicker').val('')
        $('#time').html('')

        setDisplayError(
          "เวลาที่ท่านเลือกคิวเต็มแล้ว โปรดเลือกเวลานัดใหม่!",
          "danger"
        );

        clearDisplayError(10000);

      } else {
        throw new Error(
          "Backend returned unexpected value: " + String(returnObj)
        );
      }

    } catch (error) {
      console.error("afterUserSubmit error:", error);

      showSubmitError(
        "เกิดข้อผิดพลาดในการประมวลผลผลลัพธ์ กรุณาลองใหม่อีกครั้ง"
      );

    } 
}  


function resetUserForm(){
  const form = document.getElementById("userform");
  if(!form) return;

  form.reset();
  form.classList.remove("was-validated");

  form.querySelectorAll(".is-invalid, .is-valid").forEach(element => {
    element.classList.remove("is-invalid", "is-valid");
  });

  //document.getElementById("display_error").textContent = "";
  //document.getElementById("time").innerHTML = "";
}


//---------------------- call api func ------------------------------------------------------------------------

  function initValidationEvents() {
    const fields = document.querySelectorAll(
      "#userform input, #userform textarea, #userform select"
    );

    fields.forEach(function (el) {
      const eventName = el.type === "checkbox" || el.tagName === "SELECT"
        ? "change"
        : "input";

      el.addEventListener(eventName, function () {
        if (el.checkValidity()) {
          el.classList.remove("is-invalid");
          el.classList.add("is-valid");
        } else {
          el.classList.remove("is-valid");
        }
      });
    });
  }


const mainUrl = "https://script.google.com/macros/s/AKfycbzSYPNr6CsRhPZ_ptZTW9Ll_qAxeBVXqT_cMZEu1jheJNbOHQ20JSOJm0nJLUiWCvoOCg/exec"

   
  document.addEventListener("DOMContentLoaded", async function(){
      loadingStart()
      letGoTrim();
      initValidationEvents();
      await setAddViewInit()
  });       