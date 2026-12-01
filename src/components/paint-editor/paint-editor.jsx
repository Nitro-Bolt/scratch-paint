import paper from '@nitro-bolt/paper';
import classNames from 'classnames';
import {defineMessages, injectIntl, intlShape} from 'react-intl';
import React from 'react';
import PropTypes from 'prop-types';

import PaperCanvas from '../../containers/paper-canvas.jsx';
import ScrollableCanvas from '../../containers/scrollable-canvas.jsx';

import BitBrushMode from '../../containers/bit-brush-mode.jsx';
import BitLineMode from '../../containers/bit-line-mode.jsx';
import BitOvalMode from '../../containers/bit-oval-mode.jsx';
import BitRectMode from '../../containers/bit-rect-mode.jsx';
import BitFillMode from '../../containers/bit-fill-mode.jsx';
import BitEraserMode from '../../containers/bit-eraser-mode.jsx';
import BitSelectMode from '../../containers/bit-select-mode.jsx';
import BitEffectsMode from '../../containers/bit-effects-mode.jsx';
import Box from '../box/box.jsx';
import Button from '../button/button.jsx';
import ButtonGroup from '../button-group/button-group.jsx';
import BrushMode from '../../containers/brush-mode.jsx';
import PenMode from '../../containers/pen-mode.jsx';
import EraserMode from '../../containers/eraser-mode.jsx';
import FillColorIndicatorComponent from '../../containers/fill-color-indicator.jsx';
import FillMode from '../../containers/fill-mode.jsx';
import InputGroup from '../input-group/input-group.jsx';
import LineMode from '../../containers/line-mode.jsx';
import Loupe from '../loupe/loupe.jsx';
import FixedToolsContainer from '../../containers/fixed-tools.jsx';
import ModeToolsContainer from '../../containers/mode-tools.jsx';
import OvalMode from '../../containers/oval-mode.jsx';
import PolygonMode from '../../containers/polygon-mode.jsx';
import ReshapeMode from '../../containers/reshape-mode.jsx';
import SelectMode from '../../containers/select-mode.jsx';
import StrokeColorIndicatorComponent from '../../containers/stroke-color-indicator.jsx';
import StrokeWidthIndicatorComponent from '../../containers/stroke-width-indicator.jsx';
import TextMode from '../../containers/text-mode.jsx';
import EffectsMode from '../../containers/effects-mode.jsx';

import Formats, {isBitmap, isVector} from '../../lib/format';
import canReadPixelsFromCanvas from '../../lib/tw-canvas-readback';
import styles from './paint-editor.css';

import bitmapIcon from './icons/bitmap.svg';
import swapIcon from '!../../tw-recolor/build!./icons/swap.svg';
import zoomInIcon from './icons/zoom-in.svg';
import zoomOutIcon from './icons/zoom-out.svg';
import zoomResetIcon from './icons/zoom-reset.svg';
import themeIcon from './icons/theme.svg';
import LabeledIconButton from '../labeled-icon-button/labeled-icon-button.jsx';

const messages = defineMessages({
    bitmap: {
        defaultMessage: 'Convert to Bitmap',
        description: 'Label for button that converts the paint editor to bitmap mode',
        id: 'paint.paintEditor.bitmap'
    },
    vector: {
        defaultMessage: 'Convert to Vector',
        description: 'Label for button that converts the paint editor to vector mode',
        id: 'paint.paintEditor.vector'
    },
    swap: {
        defaultMessage: 'Swap',
        description: 'Label for button that swaps the fill and stroke colors',
        id: 'paint.paintEditor.swap'
    },
    canvasReadbackBlocked: {
        // eslint-disable-next-line max-len
        defaultMessage: 'Your browser is preventing this page from reading true pixel data. Editing costumes may result in corruption, and several tools will not work at all. Please adjust your browser settings for this site for the editor to work properly.',
        description: 'Warning shown in the paint editor when the browser blocks or adds noise to canvas readback',
        id: 'tw.paint.canvasReadbackBlocked'
    },
    canvasReadbackLearnMore: {
        defaultMessage: 'Learn more',
        description: 'Link in the canvas pixel alteration warning to a page explaining the issue',
        id: 'tw.paint.canvasReadbackLearnMore'
    }
});

const PaintEditorComponent = props => (
    <div
        className={styles.editorContainer}
        dir={props.rtl ? 'rtl' : 'ltr'}
        data-paint-theme={props.theme}
    >
        {props.canvas !== null ? ( // eslint-disable-line no-negated-condition
            <div className={styles.editorContainerTop}>
                {/* First row */}
                <div className={styles.row}>
                    <FixedToolsContainer
                        canRedo={props.canRedo}
                        canUndo={props.canUndo}
                        name={props.name}
                        onRedo={props.onRedo}
                        onUndo={props.onUndo}
                        onUpdateImage={props.onUpdateImage}
                        onUpdateName={props.onUpdateName}
                        width={props.width}
                    />
                </div>
                {/* Second Row */}
                {isVector(props.format) ?
                    <div className={styles.row}>
                        <InputGroup
                            className={classNames(
                                styles.row,
                                styles.modDashedBorder,
                                styles.modLabeledIconHeight
                            )}
                        >
                            {/* fill */}
                            <FillColorIndicatorComponent
                                className={styles.modMarginAfter}
                                onOpenCustomGradient={props.onOpenCustomGradient}
                                onUpdateImage={props.onUpdateImage}
                            />
                            {/* swap colors */}
                            {!props.noSwapButton && (
                                <LabeledIconButton
                                    title={props.intl.formatMessage(messages.swap)}
                                    imgSrc={swapIcon}
                                    onClick={props.onSwapColors}
                                    className={styles.swapColorsButton}
                                />
                            )}
                            {/* stroke */}
                            <StrokeColorIndicatorComponent
                                onOpenCustomGradient={props.onOpenCustomGradient}
                                onUpdateImage={props.onUpdateImage}
                            />
                            {/* stroke width */}
                            <StrokeWidthIndicatorComponent
                                onUpdateImage={props.onUpdateImage}
                            />
                        </InputGroup>
                        <InputGroup className={styles.modModeTools}>
                            <ModeToolsContainer
                                noCutButton={props.noCutButton}
                                width={props.width}
                                height={props.height}
                                onUpdateImage={props.onUpdateImage}
                                onManageFonts={props.onManageFonts}
                                onRequestEffectParams={props.onRequestEffectParams}
                            />
                        </InputGroup>
                    </div> :
                    isBitmap(props.format) ?
                        <div className={styles.row}>
                            <InputGroup
                                className={classNames(
                                    styles.row,
                                    styles.modDashedBorder,
                                    styles.modLabeledIconHeight
                                )}
                            >
                                {/* fill */}
                                <FillColorIndicatorComponent
                                    className={styles.modMarginAfter}
                                    onOpenCustomGradient={props.onOpenCustomGradient}
                                    onUpdateImage={props.onUpdateImage}
                                />
                            </InputGroup>
                            <InputGroup className={styles.modModeTools}>
                                <ModeToolsContainer
                                    width={props.width}
                                    height={props.height}
                                    onUpdateImage={props.onUpdateImage}
                                    onManageFonts={props.onManageFonts}
                                    onRequestEffectParams={props.onRequestEffectParams}
                                />
                            </InputGroup>
                        </div> : null
                }
            </div>
        ) : null}

        <div className={styles.topAlignRow}>
            {/* Modes */}
            {props.canvas !== null && isVector(props.format) ? ( // eslint-disable-line no-negated-condition
                <div className={styles.modeSelector}>
                    <SelectMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-select'] ??
                            props.defaultKeybinds['paint-select']
                        }
                    />
                    <ReshapeMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-reshape'] ??
                            props.defaultKeybinds['paint-reshape']
                        }
                    />
                    <BrushMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-brush'] ??
                            props.defaultKeybinds['paint-brush']
                        }
                    />
                    <PenMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-pen'] ??
                            props.defaultKeybinds['paint-pen']
                        }
                    />
                    <EraserMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-eraser'] ??
                            props.defaultKeybinds['paint-eraser']
                        }
                    />
                    <FillMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-fill'] ??
                            props.defaultKeybinds['paint-fill']
                        }
                    />
                    <TextMode
                        textArea={props.textArea}
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-text'] ??
                            props.defaultKeybinds['paint-text']
                        }
                    />
                    <LineMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-line'] ??
                            props.defaultKeybinds['paint-line']
                        }
                    />
                    <OvalMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-oval'] ??
                            props.defaultKeybinds['paint-oval']
                        }
                    />
                    <PolygonMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-polygon'] ??
                            props.defaultKeybinds['paint-polygon']
                        }
                    />
                    <EffectsMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-effect'] ??
                            props.defaultKeybinds['paint-effect']
                        }
                    />
                </div>
            ) : null}

            {props.canvas !== null && isBitmap(props.format) ? ( // eslint-disable-line no-negated-condition
                <div className={styles.modeSelector}>
                    <BitBrushMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-brush'] ??
                            props.defaultKeybinds['paint-brush']
                        }
                    />
                    <BitLineMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-line'] ??
                            props.defaultKeybinds['paint-line']
                        }
                    />
                    <BitOvalMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-oval'] ??
                            props.defaultKeybinds['paint-oval']
                        }
                    />
                    <BitRectMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-polygon'] ??
                            props.defaultKeybinds['paint-polygon']
                        }
                    />
                    <TextMode
                        isBitmap
                        textArea={props.textArea}
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-text'] ??
                            props.defaultKeybinds['paint-text']
                        }
                    />
                    <BitFillMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-fill'] ??
                            props.defaultKeybinds['paint-fill']
                        }
                    />
                    <BitEraserMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-eraser'] ??
                            props.defaultKeybinds['paint-eraser']
                        }
                    />
                    <BitSelectMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-select'] ??
                            props.defaultKeybinds['paint-select']
                        }
                    />
                    <BitEffectsMode
                        onUpdateImage={props.onUpdateImage}
                        keybinding={
                            props.preferences['keybind-paint-effect'] ??
                            props.defaultKeybinds['paint-effect']
                        }
                    />
                </div>
            ) : null}

            <div className={styles.controlsContainer}>
                {canReadPixelsFromCanvas() ? null : (
                    <div
                        className={styles.farblingWarning}
                        role="alert"
                    >
                        {props.intl.formatMessage(messages.canvasReadbackBlocked)}
                        {' '}
                        <a
                            className={styles.farblingWarningLink}
                            href="https://docs.turbowarp.org/farbling"
                            rel="noopener noreferrer"
                            target="_blank"
                        >
                            {props.intl.formatMessage(messages.canvasReadbackLearnMore)}
                        </a>
                    </div>
                )}
                {/* Canvas */}
                <ScrollableCanvas
                    canvas={props.canvas}
                    hideScrollbars={props.isEyeDropping}
                    style={styles.canvasContainer}
                >
                    <PaperCanvas
                        canvasRef={props.setCanvas}
                        image={props.image}
                        imageFormat={props.imageFormat}
                        imageId={props.imageId}
                        rotationCenterX={props.rotationCenterX}
                        rotationCenterY={props.rotationCenterY}
                        theme={props.theme}
                        zoomLevelId={props.zoomLevelId}
                        onUpdateImage={props.onUpdateImage}
                    />
                    <textarea
                        className={styles.textArea}
                        ref={props.setTextArea}
                        spellCheck={false}
                    />
                    {props.isEyeDropping &&
                        props.colorInfo !== null &&
                        !props.colorInfo.hideLoupe ? (
                            <Box className={styles.colorPickerWrapper}>
                                <Loupe
                                    colorInfo={props.colorInfo}
                                    pixelRatio={paper.project.view.pixelRatio}
                                    theme={props.theme}
                                />
                            </Box>
                        ) : null
                    }
                </ScrollableCanvas>
                <div className={styles.canvasControls}>
                    {isVector(props.format) ?
                        <Button
                            className={styles.bitmapButton}
                            onClick={props.onSwitchToBitmap}
                        >
                            <img
                                className={styles.bitmapButtonIcon}
                                draggable={false}
                                src={bitmapIcon}
                            />
                            <span className={styles.buttonText}>
                                {props.intl.formatMessage(messages.bitmap)}
                            </span>
                        </Button> :
                        isBitmap(props.format) ?
                            <Button
                                className={styles.bitmapButton}
                                onClick={props.onSwitchToVector}
                            >
                                <img
                                    className={styles.bitmapButtonIcon}
                                    draggable={false}
                                    src={bitmapIcon}
                                />
                                <span className={styles.buttonText}>
                                    {props.intl.formatMessage(messages.vector)}
                                </span>
                            </Button> : null
                    }
                    {/* Canvas coordinates and zoom */}
                    <span className={styles.coordinatesText}>
                        {(() => {
                            const {width, height} = window.ReduxStore.getState().scratchGui.customStageSize;

                            const x = Math.round(paper.view?.center.x) - (width * 2);
                            const y = Math.round(paper.view?.center.y) - (height * 2);

                            return (
                                <>
                                    {`${x}, ${y}`}
                                    <br />
                                    {Math.round(paper.view?.zoom * 100)}% Zoom
                                </>
                            );
                        })()}
                    </span>
                    {/* Zoom controls */}
                    <InputGroup className={styles.zoomControls}>
                        <ButtonGroup>
                            <Button
                                className={styles.buttonGroupButton}
                                onClick={props.onZoomOut}
                            >
                                <img
                                    alt="Zoom Out"
                                    className={styles.buttonGroupButtonIcon}
                                    draggable={false}
                                    src={zoomOutIcon}
                                />
                            </Button>
                            <Button
                                className={styles.buttonGroupButton}
                                onClick={props.onZoomReset}
                            >
                                <img
                                    alt="Zoom Reset"
                                    className={styles.buttonGroupButtonIcon}
                                    draggable={false}
                                    src={zoomResetIcon}
                                />
                            </Button>
                            <Button
                                className={styles.buttonGroupButton}
                                onClick={props.onZoomIn}
                            >
                                <img
                                    alt="Zoom In"
                                    className={styles.buttonGroupButtonIcon}
                                    draggable={false}
                                    src={zoomInIcon}
                                />
                            </Button>
                        </ButtonGroup>
                        <ButtonGroup>
                            <Button
                                className={styles.buttonGroupButton}
                                onClick={props.onChangeTheme}
                            >
                                <img
                                    alt="Change theme"
                                    className={styles.buttonGroupButtonIcon}
                                    draggable={false}
                                    src={themeIcon}
                                />
                            </Button>
                        </ButtonGroup>
                    </InputGroup>
                </div>
            </div>
        </div>
    </div>
);

PaintEditorComponent.propTypes = {
    canRedo: PropTypes.func.isRequired,
    canUndo: PropTypes.func.isRequired,
    canvas: PropTypes.instanceOf(Element),
    colorInfo: Loupe.propTypes.colorInfo,
    defaultKeybinds: PropTypes.object.isRequired,
    format: PropTypes.oneOf(Object.keys(Formats)),
    image: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.instanceOf(HTMLImageElement)
    ]),
    imageFormat: PropTypes.string,
    imageId: PropTypes.string,
    intl: intlShape,
    isEyeDropping: PropTypes.bool,
    name: PropTypes.string,
    noSwapButton: PropTypes.bool,
    noCutButton: PropTypes.bool,
    onChangeTheme: PropTypes.func.isRequired,
    onManageFonts: PropTypes.func,
    onRequestEffectParams: PropTypes.func,
    onOpenCustomGradient: PropTypes.func.isRequired,
    onRedo: PropTypes.func.isRequired,
    onSwapColors: PropTypes.func.isRequired,
    onSwitchToBitmap: PropTypes.func.isRequired,
    onSwitchToVector: PropTypes.func.isRequired,
    onUndo: PropTypes.func.isRequired,
    onUpdateImage: PropTypes.func.isRequired,
    onUpdateName: PropTypes.func.isRequired,
    onZoomIn: PropTypes.func.isRequired,
    onZoomOut: PropTypes.func.isRequired,
    onZoomReset: PropTypes.func.isRequired,
    preferences: PropTypes.object.isRequired,
    rotationCenterX: PropTypes.number,
    rotationCenterY: PropTypes.number,
    rtl: PropTypes.bool,
    setCanvas: PropTypes.func.isRequired,
    setTextArea: PropTypes.func.isRequired,
    textArea: PropTypes.instanceOf(Element),
    theme: PropTypes.string,
    width: PropTypes.number,
    height: PropTypes.number,
    zoomLevelId: PropTypes.string
};

export default injectIntl(PaintEditorComponent);
