var timers  = new Array;
var images  = new Array;
function changeThumb( id, url )
{
        document.getElementById(id).src = url;
}
function thumb_path( vid ) {
	var index = parseInt( (vid - 1) / max_thumb_folders );
	var tmb_folder = 'tmb';
	if ( index !== 0 ) {
		tmb_folder = 'tmb'+ index;
	}
	var path = base_url + '/media/videos/' + tmb_folder;
    return path;
}
$(document).ready(function() {
    // Use the resolved poster directory, including the original ID and CDN.
    const timers = new WeakMap();
    $('body').on('mouseenter','img[id^="rotate_"],[id^="playvthumb_"]',function(){
        const preview=this.tagName!=='IMG';
        const img=preview?this.querySelector('img'):this;
        if (!img || img.classList.contains('img-private') || timers.has(this)) return;
        const original=img.src, base=new URL('.',original).href;
        if(new URL(base).origin===location.origin)return;
        if (!base.startsWith('https://') || !original.match(/\/[0-9]+\.jpg(\?.*)?$/)) return;
        const count=Number(this.id.split('_')[2]);
        const state={img,original};
        if(preview){
            const clip=document.createElement('video');
            clip.muted=true;clip.loop=true;clip.playsInline=true;clip.autoplay=true;
            clip.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:contain';
            for(const ext of ['webm','mp4']){
                const src=document.createElement('source');src.src=base+'video.'+ext;clip.appendChild(src);
            }
            this.appendChild(clip);state.clip=clip;
        } else if(count>1 && count<=255){
            let i=0;state.timer=setInterval(()=>{img.src=base+(i++%count+1)+'.jpg';},550);
        }
        timers.set(this,state);
    }).on('mouseleave','img[id^="rotate_"],[id^="playvthumb_"]',function(){
        const state=timers.get(this);if(!state)return;
        if(state.timer){clearInterval(state.timer);state.img.src=state.original;}
        if(state.clip){state.clip.pause();state.clip.remove();}
        timers.delete(this);
    });
});
