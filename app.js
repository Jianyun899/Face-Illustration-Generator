let uploadedImage = null;
let selectedStyle = 'anime';

// 上传区域交互
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const preview = document.getElementById('preview');
const uploadPrompt = document.getElementById('uploadPrompt');
const styleSection = document.getElementById('styleSection');
const generateBtn = document.getElementById('generateBtn');

uploadArea.addEventListener('click', () => fileInput.click());

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('border-purple-400');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('border-purple-400');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('border-purple-400');
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        handleImageUpload(file);
    }
});

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) handleImageUpload(file);
});

function handleImageUpload(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        uploadedImage = e.target.result;
        preview.src = uploadedImage;
        uploadPrompt.classList.add('hidden');
        preview.classList.remove('hidden');
        styleSection.classList.remove('hidden');
        generateBtn.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
}

// 风格选择
document.querySelectorAll('.style-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.style-btn').forEach(b => 
            b.classList.remove('border-purple-500', 'bg-purple-50')
        );
        btn.classList.add('border-purple-500', 'bg-purple-50');
        selectedStyle = btn.dataset.style;
    });
});

// 默认选中第一个风格
document.querySelector('.style-btn').click();

// 生成插画
generateBtn.addEventListener('click', async () => {
    const loading = document.getElementById('loading');
    const result = document.getElementById('result');
    
    generateBtn.disabled = true;
    loading.classList.remove('hidden');
    result.classList.add('hidden');
    
    try {
        const response = await fetch('/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                image: uploadedImage,
                style: selectedStyle
            })
        });
        
        const data = await response.json();
        
        if (data.output) {
            document.getElementById('resultImage').src = data.output;
            result.classList.remove('hidden');
        }
    } catch (error) {
        alert('生成失败: ' + error.message);
    } finally {
        loading.classList.add('hidden');
        generateBtn.disabled = false;
    }
});

// 下载功能
document.getElementById('downloadBtn').addEventListener('click', () => {
    const img = document.getElementById('resultImage');
    const a = document.createElement('a');
    a.href = img.src;
    a.download = 'face-illustration.png';
    a.click();
});
