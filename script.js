const fileInput = document.getElementById('fileInput');
const workspace = document.getElementById('workspace');
const widthInput = document.getElementById('widthInput');
const heightInput = document.getElementById('heightInput');
const applyResize = document.getElementById('applyResize');
const saveBtn = document.getElementById('saveBtn');
const deleteBtn = document.getElementById('deleteBtn');
const autoScaleCheckbox = document.getElementById('autoScaleCheckbox');

let selectedImage = null;
let originalRatio = null;

fileInput.addEventListener('change', (e) => {
    const files = e.target.files;
    Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = function(event) {
            const img = document.createElement('img');
            img.src = event.target.result;
            img.style.left = "10px"; img.style.top = "10px"; img.draggable = false;
            workspace.appendChild(img);
            img.addEventListener('click', () => {
                selectedImage = img;
                originalRatio = img.width / img.height;
                widthInput.value = Math.round(img.width / 37.8);
                heightInput.value = Math.round(img.height / 37.8);
            });
            dragElement(img);
        };
        reader.readAsDataURL(file);
    });
});

heightInput.addEventListener('input', () => {
    if(selectedImage && autoScaleCheckbox.checked) {
        const newHeight = heightInput.value * 37.8;
        const newWidth = newHeight * originalRatio;
        widthInput.value = Math.round(newWidth / 37.8);
    }
});

applyResize.addEventListener('click', () => {
    if(selectedImage) {
        const newWidth = widthInput.value * 37.8;
        const newHeight = heightInput.value * 37.8;
        selectedImage.style.width = `${newWidth}px`;
        selectedImage.style.height = `${newHeight}px`;
    }
});

saveBtn.addEventListener('click', () => {
    const images = workspace.querySelectorAll('img');
    images.forEach((img, index) => {
        const link = document.createElement('a');
        link.href = img.src; link.download = `image_${index+1}.png`; link.click();
    });
});

deleteBtn.addEventListener('click', () => {
    if(selectedImage) {
        workspace.removeChild(selectedImage);
        selectedImage = null;
    } else {
        alert("اختر صورة أولاً للحذف!");
    }
});

function dragElement(elmnt) {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    elmnt.onmousedown = dragMouseDown;
    function dragMouseDown(e) { e.preventDefault(); pos3 = e.clientX; pos4 = e.clientY; document.onmouseup = closeDragElement; document.onmousemove = elementDrag; }
    function elementDrag(e) { e.preventDefault(); pos1 = pos3 - e.clientX; pos2 = pos4 - e.clientY; pos3 = e.clientX; pos4 = e.clientY; elmnt.style.top = (elmnt.offsetTop - pos2) + "px"; elmnt.style.left = (elmnt.offsetLeft - pos1) + "px"; }
    function closeDragElement() { document.onmouseup = null; document.onmousemove = null; }
}