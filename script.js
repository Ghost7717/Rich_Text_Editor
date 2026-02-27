

const formatDoc = (cmd, value = false) => {
    if (value) {
        document.execCommand(cmd, false, value)
    } else {
        document.execCommand(cmd)
    }

}
const handleAddLink = () => {
    const url = prompt("Enter the URL")
    formatDoc("createLink", url)
}

let content = document.querySelector(".content")

content.addEventListener('mouseenter', () => {
    let anchors = content.querySelectorAll("a")
    // console.log(anchors)

    anchors.forEach((anchor) => {
        anchor.setAttribute("target", "_blank");
        content.setAttribute("contenteditable", "false")
        content.addEventListener('mouseenter', () => {
            content.setAttribute("contenteditable", "true")
        })
    })


})

let fileName = document.getElementById("fileName")
const handleAddFile = (value) => {
    if (value === 'new') {
        content.innerHTML = ""
        fileName.value = 'File Name'
    }
    if (value === 'pdf') {
        html2pdf(content).save(fileName.value)
    }
    if(value === 'txt'){
        let extractedText = content.innerText;
        let blob = new Blob([extractedText])
        let url = URL.createObjectURL(blob)
        let a = document.createElement("a")
        a.href = url
        a.download = fileName.value + ".txt"
        a.click()
    }
}

let showCode = document.getElementById('show_code')
let active = false

showCode.addEventListener('click', () => {
    active = !active
    showCode.dataset.active = active
    if (active) {
        content.setAttribute('contenteditable', 'false')
        content.innerText = content.innerHTML

    } else {
        content.setAttribute('contenteditable', 'true')
        content.innerHTML = content.innerText
    }
})

