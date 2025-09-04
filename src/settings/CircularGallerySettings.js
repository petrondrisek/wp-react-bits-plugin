import { __ } from '@wordpress/i18n';
import { memo } from '@wordpress/element';
import { TextControl, RangeControl, ColorPicker, Button } from '@wordpress/components';
import { MediaUpload } from '@wordpress/block-editor'

const CircularGallerySettings = memo(({ attributes, setAttributes }) => {
    const { 
        CircularGallery_items,
        CircularGallery_bend,
        CircularGallery_textColor,
        CircularGallery_borderRadius,
        CircularGallery_scrollSpeed,
        CircularGallery_scrollEase
    } = attributes

    return (<>
        <RangeControl
            label={ __('Bend level', 'react-bits') }
            value={ CircularGallery_bend }
            step={ 1 }
            min={ -10 }
            max={ 10 }
            onChange={ (value) => setAttributes({ CircularGallery_bend: value }) }
            __nextHasNoMarginBottom
            __next40pxDefaultSize
        />

        <label>Text color</label>
        <ColorPicker
            color={ CircularGallery_textColor }
            onChange={ (color) => setAttributes({ CircularGallery_textColor: color })}
            defaultValue={ CircularGallery_textColor }
        />

        <RangeControl
            label={ __('Border radius', 'react-bits') }
            value={ CircularGallery_borderRadius }
            step={ 0.05 }
            min={ 0 }
            max={ 0.5 }
            onChange={ (value) => setAttributes({ CircularGallery_borderRadius: value })}
            __nextHasNoMarginBottom
            __next40pxDefaultSize
        />

        <RangeControl
            label={ __('Scroll speed', 'react-bits')}
            value={ CircularGallery_scrollSpeed }
            step={ 0.5 }
            min={ 0.5 }
            max={ 5 }
            onChange={ (value) => setAttributes({ CircularGallery_scrollSpeed: value })}
            __nextHasNoMarginBottom
            __next40pxDefaultSize
        />

        <RangeControl
            label={ __('Scroll ease', 'react-bits')}
            value={ CircularGallery_scrollEase }
            min={ 0.01 }
            max={ 0.15 }
            step={ 0.01 }
            onChange={ (value) => setAttributes({ CircularGallery_scrollEase: value })}
            __nextHasNoMarginBottom
            __next40pxDefaultSize
        />

        <MediaUpload
            onSelect={(media) => setAttributes({ CircularGallery_items: [ ...CircularGallery_items, {image: media.url, text: ''} ]})}
            allowedTypes={[ 'image' ]}
            render={({ open }) => (
                <Button 
                    onClick={ open } 
                    variant="secondary" 
                    style={{ height: '60px', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                >
                    Add new image
                </Button>
            )}
        />

        <div style={{marginTop: "16px"}}>
            {CircularGallery_items && CircularGallery_items.map((item, index) => (
                <div key={`cg_i_${index}`} style={{display: "flex", flexDirection: "row", gap: "0.5rem", alignItems: "center"}}>
                    <img src={item.image} alt="Item image" width={40} />
                    <TextControl
                        placeholder="Set text for the image"
                        value={ item.text }
                        onChange={(value) => {
                            const newItems = [...CircularGallery_items];
                            newItems[index] = { ...newItems[index], text: value };
                            setAttributes({ CircularGallery_items: newItems });
                        }}
                        __next40pxDefaultSize
                        __nextHasNoMarginBottom
                    />
                    <Button
                        isDestructive
                        onClick={() => {
                        const newItems = CircularGallery_items.filter((_, i) => i !== index);
                        setAttributes({ CircularGallery_items: newItems });
                        }}
                        style={{marginLeft: "auto"}}
                    >
                        X
                    </Button>
                </div>
            ))}
        </div>
    </>)
},
(prev, next) => {
    return (
        prev.attributes.CircularGallery_items === next.attributes.CircularGallery_items &&
        prev.attributes.CircularGallery_bend === next.attributes.CircularGallery_bend &&
        prev.attributes.CircularGallery_borderRadius === next.attributes.CircularGallery_borderRadius &&
        prev.attributes.CircularGallery_textColor === next.attributes.CircularGallery_textColor &&
        prev.attributes.CircularGallery_scrollSpeed === next.attributes.CircularGallery_scrollSpeed &&
        prev.attributes.CircularGallery_scrollEase === next.attributes.CircularGallery_scrollEase
    )
});

export default CircularGallerySettings