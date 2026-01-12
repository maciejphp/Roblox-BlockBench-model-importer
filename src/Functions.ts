import {t} from "@rbxts/t";

export const validateCubeData = (cube: cubeDataInput): string | undefined => {
	if (!t.string(cube.Name)) return "Wrong Name";
	if (!t.table(cube.Position) || cube.Position.size() !== 3 || !cube.Position.every((n) => t.number(n)))
		return "Wrong Position";
	if (!t.table(cube.Size) || cube.Size.size() !== 3 || !cube.Size.every((n) => t.number(n))) return "Wrong Size";
	if (!t.table(cube.Rotation) || cube.Rotation.size() !== 3 || !cube.Rotation.every((n) => t.number(n)))
		return "Wrong Rotation";

    if (!t.table(cube.UVData)) return "Wrong UVData";
    const faces = ["Front", "Right", "Left", "Back", "Top", "Bottom"] as const;
    for (const face of faces) {
        print(cube.UVData[face])
        if (!t.table(cube.UVData[face]) || cube.UVData[face].UV.size() !== 4 ||
            !cube.UVData[face].UV.every((n) => t.number(n))) {
			return "Wrong UV for face " + face;
		}
	}
};




interface UvFaceInput {
    UV: [number, number, number, number];
    Texture: string | false;
}

declare global {
    interface cubeDataInput {
        Name: string;
        Position: number[];
        Size: number[];
        Rotation: number[];
        UVData: {
            Front: UvFaceInput;
            Right: UvFaceInput;
            Left: UvFaceInput;
            Back: UvFaceInput;
            Top: UvFaceInput;
            Bottom: UvFaceInput;
        };
    }

    interface UVFaceData extends Configuration {
        UVPosition: Vector3Value;
        UVSize: Vector3Value;
        TextureId: NumberValue;
        TextureName: NumberValue;
    }
    interface BBPart extends Part {
        UVTop?: UVFaceData;
        UVBottom?: UVFaceData;
        UVFront?: UVFaceData;
        UVBack?: UVFaceData;
        UVLeft?: UVFaceData;
        UVRight?: UVFaceData;
    }
}
