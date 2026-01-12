import Make from "@rbxts/make";
import Object from "@rbxts/object-utils";
import { AssetService } from "@rbxts/services";

type UVInput = [number, number, number, number];

interface UVOutput {
	startPosition: Vector2;
	size: Vector2;
	rotation: 0 | 90 | 180 | 270;
}

function convertUV([x1, y1, x2, y2]: UVInput): UVOutput {
	// Start position (upper-left corner)
	const startX = math.min(x1, x2);
	const startY = math.min(y1, y2);

	// Size (always positive)
	const width = math.abs(x2 - x1);
	const height = math.abs(y2 - y1);

	// Rotation detection
	let rotation: UVOutput["rotation"];

	if (x2 > x1 && y2 > y1) {
		rotation = 0;
	} else if (x2 < x1 && y2 > y1) {
		rotation = 90;
	} else if (x2 < x1 && y2 < y1) {
		rotation = 180;
	} else {
		rotation = 270;
	}

	return {
		startPosition: new Vector2(startX, startY),
		size: new Vector2(width, height),
		rotation,
	};
}

let lastzIndex = 0;
export function CreateBBModel(modelData: cubeDataInput[]): Model | string {
	// Create a new model to preview
	const model = new Instance("Model");

	const uniqueTextureNames = new Map<string, true>();

	try {
		// Load textures
		// const textures = new Map<string, EditableImage>();
		// for (const [textureName, textureId] of Object.entries(modelData.Textures)) {
		// 	const name = textureName.gsub("_", "")[0];
		// 	if (textures.get(name) !== undefined) continue; // Skip empty textures
		// 	const srcImage = AssetService.CreateEditableImageAsync(Content.fromUri(`rbxassetid://${textureId}`));
		// 	textures.set(name, srcImage);
		// }

		// Create parts
		modelData.forEach((cube) => {
			const part = Make("Part", {
				Name: cube.Name,
				Size: new Vector3(cube.Size[0], cube.Size[1], cube.Size[2]),
				Position: new Vector3(cube.Position[0], cube.Position[1], cube.Position[2]),
				Rotation: new Vector3(cube.Rotation[0], cube.Rotation[1], cube.Rotation[2]),
				Anchored: true,
				CanCollide: false,
				CanQuery: false,
				CanTouch: false,
				Transparency: cube.Name.sub(1, 1) === "_" ? 1 : 0,
			});
			part.Parent = model;

			// Get source texture
			// const srcImage = textures.get(cube.Name.gsub("_", "")[0]);
			// if (srcImage === undefined) {
			// 	throw `Error: Unable to load texture for cube ${cube.Name}`;
			// }

			Object.entries(cube.UVData).forEach(([face, uv]) => {
				if (uv.Texture === false) return; // Skip faces with no texture
				// Crop each face based on UV
				const uvData = convertUV(uv.UV);
				// if (uvData.size.X === 0 || uvData.size.Y === 0) return; // Skip zero-size UVs. Used for invisible faces.
				if (uvData.size.X < 1 || uvData.size.Y < 1) return; // Skip zero-size UVs. Used for invisible faces.

				uniqueTextureNames.set(uv.Texture, true);

				Make("Configuration", {
					Name: `UV${face}`,

					Children: [
						Make("Vector3Value", {
							Name: "UVPosition",
							Value: new Vector3(uvData.startPosition.X, uvData.startPosition.Y, uvData.rotation),
						}),
						Make("Vector3Value", {
							Name: "UVSize",
							Value: new Vector3(uvData.size.X, uvData.size.Y, 0),
						}),
						Make("NumberValue", {
							Name: "TextureId",
							Value: 0, // Placeholder texture ID
						}),
						Make("NumberValue", {
							Name: "TextureName",
							Value: uniqueTextureNames.size(),
						}),
					],
				}).Parent = part;

				part.AddTag("BBPart");

				// print(uvData.size);
				// const dstImage = AssetService.CreateEditableImage({ Size: uvData.size });

				// dstImage.DrawImageTransformed(new Vector2(0, 0), new Vector2(1, 1), 0, srcImage, {
				// 	CombineType: Enum.ImageCombineType.Overwrite as unknown as Enum.ImageCombineType.AlphaBlend,
				// 	SamplingMode: Enum.ResamplerMode.Pixelated as unknown as Enum.ResamplerMode.Default,
				// 	PivotPoint: uvData.startPosition,
				// });

				// // Apply cropped texture to the correct face
				// const surfaceUi = Make("SurfaceGui", {
				// 	Face: Enum.NormalId[face],
				// 	ZIndexBehavior: Enum.ZIndexBehavior.Global,
				// 	ZOffset: lastzIndex,
				// });
				// lastzIndex += 10;

				// const imageLabel = Make("ImageLabel", {
				// 	Size: UDim2.fromScale(1, 1),
				// 	BackgroundTransparency: 1,
				// 	ResampleMode: Enum.ResamplerMode.Pixelated,
				// });
				// imageLabel.ImageContent = Content.fromObject(dstImage);
				// imageLabel.Parent = surfaceUi;
				// surfaceUi.Parent = part;
			});
		});
	} catch (e) {
		return `Error: Unable to load texture for cube ${tostring(e)}`;
	}
	return model;
}
