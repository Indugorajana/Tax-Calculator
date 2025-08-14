function clicked(){
    const tax=document.getElementById("taxHolder")
    const salary=document.getElementById("inputSalary")
    const finalsalary=document.getElementById("handSalary")
    const inputData=document.getElementById("input").value
    const inputperData=document.getElementById("inputPer").value
    const taxPercentage=Math.floor((inputperData/100)*inputData)
    tax.innerText=`tax deducted:${taxPercentage}`
    salary.innerText=`total salary:${inputData}`
    finalsalary.innerText=`hand salary:${inputData-taxPercentage}`
}
