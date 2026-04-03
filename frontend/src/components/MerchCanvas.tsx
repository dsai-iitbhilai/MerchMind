import { useEffect, useRef } from "react";
import { Stage, Layer, Rect, Text, Transformer } from "react-konva";
import { Image as KonvaImage } from "react-konva";
import useImage from "use-image";

const CANVAS_WIDTH = 4500;
const CANVAS_HEIGHT = 5400;

export type CanvasObject =
  | {
      type: "text";
      text: string;
      x: number;
      y: number;
      fontSize: number;
      color: string;
    }
  | {
      type: "image";
      src: string;
      x: number;
      y: number;
      width: number;
      height: number;
    };

type MerchCanvasProps = {
  objects: CanvasObject[];
  selectedIndex: number | null;
  onSelect: (index: number | null) => void;
  onChange: (objects: CanvasObject[]) => void;
};

function ImageNode({
  obj,
  isSelected,
  onSelect,
  onChange,
  nodeRef,
}: {
  obj: Extract<CanvasObject, { type: "image" }>;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (next: Extract<CanvasObject, { type: "image" }>) => void;
  nodeRef: any;
}) {
  const [image] = useImage(obj.src);

  return (
    <KonvaImage
      ref={nodeRef}
      image={image}
      x={obj.x}
      y={obj.y}
      width={obj.width}
      height={obj.height}
      draggable={isSelected}
      onClick={onSelect}
      onTap={onSelect}
      onDragEnd={(e) =>
        onChange({ ...obj, x: e.target.x(), y: e.target.y() })
      }
      onTransformEnd={(e) => {
        const node = e.target;
        const scaleX = node.scaleX();
        const scaleY = node.scaleY();

        node.scaleX(1);
        node.scaleY(1);

        onChange({
          ...obj,
          x: node.x(),
          y: node.y(),
          width: Math.max(50, obj.width * scaleX),
          height: Math.max(50, obj.height * scaleY),
        });
      }}
    />
  );
}

export default function MerchCanvas({
  objects,
  selectedIndex,
  onSelect,
  onChange,
}: MerchCanvasProps) {
  const transformerRef = useRef<any>(null);
  const textRefs = useRef<any[]>([]);
  const imageRefs = useRef<any[]>([]);
  // 🔹 Keep refs aligned with objects array
  useEffect(() => {
    textRefs.current = textRefs.current.slice(0, objects.length);
    imageRefs.current = imageRefs.current.slice(0, objects.length);
  }, [objects.length]);

  // 🔹 Attach transformer to selected node
  useEffect(() => {
    if (!transformerRef.current) return;

    if (selectedIndex === null) {
      transformerRef.current.nodes([]);
      return;
    }

    const node =
      textRefs.current[selectedIndex] ||
      imageRefs.current[selectedIndex];

    if (node) {
      transformerRef.current.nodes([node]);
      transformerRef.current.getLayer()?.batchDraw();
    }
  }, [selectedIndex, objects]);

  return (
    <div className="overflow-auto border rounded bg-gray-200 p-4">
      <Stage
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        scaleX={0.2}
        scaleY={0.2}
        onMouseDown={(e) => {
          if (e.target === e.target.getStage()) onSelect(null);
        }}
      >
        <Layer>
          <Rect
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            fill="#ffffff"
            onMouseDown={() => onSelect(null)}
          />

          {objects.map((obj, idx) => {
            if (!("type" in obj) || obj.type === "text") {
              return (
                <Text
                  key={idx}
                  ref={(el) => (textRefs.current[idx] = el)}
                  text={obj.text}
                  x={obj.x}
                  y={obj.y}
                  fontSize={obj.fontSize}
                  fill={obj.color}
                  draggable={selectedIndex === idx}
                  onClick={() => onSelect(idx)}
                  onTap={() => onSelect(idx)}
                  onDragEnd={(e) => {
                    const updated = [...objects];
                    updated[idx] = {
                      type: "text",
                      ...obj,
                      x: e.target.x(),
                      y: e.target.y(),
                    };
                    onChange(updated);
                  }}
                  onTransformEnd={(e) => {
                    const node = e.target;
                    const scaleX = node.scaleX();

                    node.scaleX(1);
                    node.scaleY(1);

                    const updated = [...objects];
                    updated[idx] = {
                      ...obj,
                      fontSize: Math.max(
                        20,
                        Math.round(obj.fontSize * scaleX)
                      ),
                      x: node.x(),
                      y: node.y(),
                    };
                    onChange(updated);
                  }}
                />
              );
            }

            if (obj.type === "image") {
              return (
                <ImageNode
                  key={idx}
                  obj={obj}
                  isSelected={selectedIndex === idx}
                  nodeRef={(el: any) => (imageRefs.current[idx] = el)}
                  onSelect={() => onSelect(idx)}
                  onChange={(next) => {
                    const updated = [...objects];
                    updated[idx] = next;
                    onChange(updated);
                  }}
                />
              );
            }

            return null;
          })}

          {selectedIndex !== null && (
            <Transformer
              ref={transformerRef}
              rotateEnabled={false}
              enabledAnchors={[
                "top-left",
                "top-right",
                "bottom-left",
                "bottom-right",
              ]}
            />
          )}
        </Layer>
      </Stage>
    </div>
  );
}
