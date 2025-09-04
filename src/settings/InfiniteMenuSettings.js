import { __ } from '@wordpress/i18n';
import { memo } from '@wordpress/element';
import { TextControl, Button, SelectControl } from '@wordpress/components';
import { MediaUpload } from '@wordpress/block-editor';

const InfiniteMenuSettings = memo(({ attributes, setAttributes }) => {
    const { 
        InfiniteMenu_items,
        InfiniteMenu_backgroundColor
    } = attributes

    return (<>
        <label>Background color</label>
        <SelectControl 
            value={ InfiniteMenu_backgroundColor }
            onChange={ (color) => setAttributes({ InfiniteMenu_backgroundColor: color }) }
            options={ [
                { value: [0, 0, 0], label: "Black" },
                { value: [255, 255, 255], label: "White" },
            ]}
        />

        <MediaUpload
            onSelect={(media) => setAttributes({ InfiniteMenu_items: [ ...InfiniteMenu_items, {image: media.url, link: '', title: '', description: ''} ]})}
            allowedTypes={[ 'image' ]}
            render={({ open }) => (
                <Button 
                    onClick={ open } 
                    variant="secondary" 
                    style={{ height: '60px', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '16px' }}
                >
                    Add new image
                </Button>
            )}
        />

        <div style={{marginTop: "16px"}}>
            {InfiniteMenu_items && InfiniteMenu_items.map((item, index) => (
                <div key={`im_i_${index}`} style={{display: "flex", flexDirection: "column", gap: "0.5rem", alignItems: "center"}}>
                    <img src={item.image} alt="Item image" width={40} />
                    <TextControl
                        placeholder="Set link (full URL)"
                        value={ item.link }
                        onChange={(value) => {
                            const newItems = [...InfiniteMenu_items];
                            newItems[index] = { ...newItems[index], link: value };
                            setAttributes({ InfiniteMenu_items: newItems });
                        }}
                        __next40pxDefaultSize
                        __nextHasNoMarginBottom
                    />
                    <TextControl
                        placeholder="Set description"
                        value={ item.description }
                        onChange={(value) => {
                            const newItems = [...InfiniteMenu_items];
                            newItems[index] = { ...newItems[index], description: value };
                            setAttributes({ InfiniteMenu_items: newItems });
                        }}
                        __next40pxDefaultSize
                        __nextHasNoMarginBottom
                    />
                    <Button
                        isDestructive
                        onClick={() => {
                        const newItems = InfiniteMenu_items.filter((_, i) => i !== index);
                        setAttributes({ InfiniteMenu_items: newItems });
                        }}
                        style={{marginLeft: "auto"}}
                    >
                        Remove item
                    </Button>
                </div>
            ))}
        </div>
    </>)
},
(prev, next) => {
    return (
        prev.attributes.InfiniteMenu_items === next.attributes.InfiniteMenu_items &&
        prev.attributes.InfiniteMenu_backgroundColor === next.attributes_InfiniteMenu_backgroundColor
    )
});

export default InfiniteMenuSettings