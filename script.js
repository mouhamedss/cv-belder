let isPro = false;

const templateSelect = document.getElementById("templateSelect");
const langSelect = document.getElementById("langSelect");
const proColor = document.getElementById("proColor");

function activatePro() {
  isPro = true;
  alert("🎉 تم تفعيل النسخة PRO! يمكنك الآن استخدام القوالب Pro وألوان مخصصة وتحميل PDF بدون العلامة المائية.");
}

function generateCV() {
  const lang = langSelect.value;

  const name = document.getElementById("name").value || (lang==="ar"?"اسمك هنا":"Your Name");
  const job = document.getElementById("job").value || (lang==="ar"?"المسمى الوظيفي":"Job Title");
  const summary = document.getElementById("summary").value || (lang==="ar"?"نبذة مختصرة عنك":"Short summary about you");

  document.getElementById("cv-name").innerText = name;
  document.getElementById("cv-job").innerText = job;
  document.getElementById("cv-summary").innerText = summary;

  document.getElementById("cv-email").innerText = document.getElementById("email").value;
  document.getElementById("cv-phone").innerText = document.getElementById("phone").value;

  // المهارات
  const skillsList = document.getElementById("cv-skills");
  skillsList.innerHTML = "";
  const skills = document.getElementById("skills").value.split(",");
  skills.forEach(skill=>{
    if(skill.trim()!==""){
      const li = document.createElement("li");
      li.innerHTML = `⭐ ${skill.trim()}`;
      skillsList.appendChild(li);
    }
  });

  const cv = document.getElementById("cv");
  cv.className="preview";
  const selected = templateSelect.value;

  if(selected==="1"){ document.getElementById("watermark").style.display="block"; }
  else if(selected==="2"){ cv.classList.add("template2"); document.getElementById("watermark").style.display="block"; }
  else if(selected==="3"){
    if(isPro){ 
      cv.classList.add("template3");
      cv.style.borderLeft=`10px solid ${proColor.value}`;
      document.getElementById("watermark").style.display="none";
    } else {
      alert("⚠️ القالب Pro متاح فقط للنسخة PRO.");
      cv.classList.add("template1");
      document.getElementById("watermark").style.display="block";
    }
  }

  cv.style.direction = lang==="ar"?"rtl":"ltr";
}

function downloadPDF(){
  const element = document.getElementById("cv");
  html2pdf().from(element).save("My_CV.pdf");
}
