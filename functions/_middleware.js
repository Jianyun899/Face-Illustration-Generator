export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    
    // 处理API请求
    if (url.pathname === '/api/generate' && request.method === 'POST') {
      return handleGenerate(request, env);
    }
    
    // 返回静态文件
    return env.ASSETS.fetch(request);
  }
};

async function handleGenerate(request, env) {
  try {
    const { image, style } = await request.json();
    
    // 风格映射到Replicate提示词
    const stylePrompts = {
      anime: 'anime style illustration, vibrant colors, manga art',
      cartoon: 'cartoon illustration, bold lines, playful style',
      sketch: 'pencil sketch, hand-drawn, artistic lines',
      watercolor: 'watercolor painting, soft colors, artistic'
    };
    
    const prompt = stylePrompts[style] || stylePrompts.anime;
    
    // 调用Replicate API
    const response = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        'Authorization': `Token ${env.REPLICATE_API_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        version: 'stability-ai/sdxl:39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b',
        input: {
          image: image,
          prompt: prompt,
          negative_prompt: 'blurry, low quality, distorted'
        }
      })
    });
    
    const prediction = await response.json();
    
    // 轮询结果
    let result = prediction;
    while (result.status !== 'succeeded' && result.status !== 'failed') {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const pollResponse = await fetch(
        `https://api.replicate.com/v1/predictions/${result.id}`,
        {
          headers: {
            'Authorization': `Token ${env.REPLICATE_API_TOKEN}`
          }
        }
      );
      result = await pollResponse.json();
    }
    
    if (result.status === 'failed') {
      throw new Error('生成失败');
    }
    
    return new Response(JSON.stringify({ output: result.output[0] }), {
      headers: { 'Content-Type': 'application/json' }
    });
    
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
