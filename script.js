function calculate() {
  let money = Number(document.querySelector("#money").value);
  let sons = Number(document.querySelector("#sons").value);
  let girls = Number(document.querySelector("#daughters").value);
  let spouse = document.querySelector("#spouse").value;
  let deceased = document.querySelector("#deceased").value;
  let father = document.querySelector("#father").checked;
  let mother = document.querySelector("#mother").checked;
  let result = document.querySelector("#result");

  if (money <= 0 || !Number.isFinite(money) ||
      !Number.isInteger(sons) || sons < 1 ||
      !Number.isInteger(girls) || girls < 0) {
    result.innerHTML = "من فضلك أدخلي بيانات صحيحة، مع وجود ابن واحد على الأقل.";
    return;
  }

  if ((deceased == "male" && spouse == "husband") ||
      (deceased == "female" && spouse == "wife")) {
    result.innerHTML = "اختيار الزوج أو الزوجة غير متوافق مع المتوفى.";
    return;
  }

  let heirs = [];
  let rest = money;

  function add(name, fraction, reason) {
    let amount = money * fraction;
    heirs.push([name, fraction, amount, reason]);
    rest -= amount;
  }

  if (spouse == "wife")
    add("الزوجة", 1/8, "الثمن لوجود فرع وارث");

  if (spouse == "husband")
    add("الزوج", 1/4, "الربع لوجود فرع وارث");

  if (mother)
    add("الأم", 1/6, "السدس لوجود فرع وارث");

  if (father)
    add("الأب", 1/6, "السدس مع وجود ابن ذكر");

  let units = sons * 2 + girls;
  let unit = rest / units;

  heirs.push([
    "الأبناء الذكور (" + sons + ")",
    (unit * sons * 2) / money,
    unit * sons * 2,
    "الباقي بالتعصيب"
  ]);

  if (girls > 0) {
    heirs.push([
      "البنات (" + girls + ")",
      (unit * girls) / money,
      unit * girls,
      "للذكر مثل حظ الأنثيين"
    ]);
  }

  result.innerHTML = `
    <h3>✦ نتيجة توزيع التركة ✦</h3>
    <table>
      <tr>
        <th>الوارث</th>
        <th>النصيب</th>
        <th>المبلغ</th>
        <th>السبب</th>
      </tr>
      ${heirs.map(h => `
        <tr>
          <td>${h[0]}</td>
          <td>${h[1].toFixed(4)}</td>
          <td>${h[2].toFixed(2)} جنيه</td>
          <td>${h[3]}</td>
        </tr>
      `).join("")}
      <tr>
        <th colspan="2">إجمالي التركة</th>
        <th colspan="2">${money.toLocaleString("ar-EG")} جنيه</th>
      </tr>
    </table>
    <p>عدد وحدات تقسيم الباقي: ${units}</p>
    <p>قيمة الوحدة: ${unit.toFixed(2)} جنيه</p>
  `;
}

function resetForm() {
  document.querySelector("#money").value = "";
  document.querySelector("#sons").value = 1;
  document.querySelector("#daughters").value = 0;
  document.querySelector("#spouse").value = "none";
  document.querySelector("#deceased").value = "male";
  document.querySelector("#father").checked = false;
  document.querySelector("#mother").checked = false;
  document.querySelector("#result").innerHTML =
    "<h3>نتيجة الحساب</h3>ستظهر تفاصيل الميراث هنا";
}