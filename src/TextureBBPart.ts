import Make from "@rbxts/make";
import { AssetService } from "@rbxts/services";

const getBaseTexture = (textureId: number) => {
    return AssetService.CreateEditableImageAsync(Content.fromUri(`rbxassetid://${textureId}`));
}

export const TextureBBPart = (bbPart: BBPart) => {
    const textureFaces = [
        { face: "Front", normalId: Enum.NormalId.Front },
        { face: "Back", normalId: Enum.NormalId.Back },
        { face: "Left", normalId: Enum.NormalId.Left },
        { face: "Right", normalId: Enum.NormalId.Right },
        { face: "Top", normalId: Enum.NormalId.Top },
        { face: "Bottom", normalId: Enum.NormalId.Bottom },
    ];
    let lastzIndex = 0;

    textureFaces.forEach(({ face, normalId }) => {
        // Remove existing texture if any
        bbPart.FindFirstChild(`BBTexture${face}`)?.Destroy();

        const uvData = bbPart.FindFirstChild(`UV${face}`) as UVFaceData | undefined;
        if (uvData === undefined) return;

        const textureId = uvData.TextureId.Value;
        const uvPosition = uvData.UVPosition.Value;
        const uvSize = uvData.UVSize.Value;

        if (textureId === 0) return; // Skip invalid textures

        const baseTexture = getBaseTexture(textureId);

        // Create cropped texture
        const texture = AssetService.CreateEditableImage({ Size: new Vector2(uvSize.X, uvSize.Y) });
        texture.DrawImageTransformed(new Vector2(0, 0), new Vector2(1, 1), 0, baseTexture, {
            CombineType: Enum.ImageCombineType.Overwrite as unknown as Enum.ImageCombineType.AlphaBlend,
            SamplingMode: Enum.ResamplerMode.Pixelated as unknown as Enum.ResamplerMode.Default,
            PivotPoint: new Vector2(uvPosition.X, uvPosition.Y),
        });

        // Apply cropped texture to the correct face
        const surfaceUi = Make("SurfaceGui", {
            Name: `BBTexture${face}`,
            Face: normalId,
            ZIndexBehavior: Enum.ZIndexBehavior.Global,
            ZOffset: lastzIndex,
        });
        lastzIndex += 10;

        const imageLabel = Make("ImageLabel", {
            Size: UDim2.fromScale(1, 1),
            BackgroundTransparency: 1,
            ResampleMode: Enum.ResamplerMode.Pixelated,
        });
        imageLabel.ImageContent = Content.fromObject(texture);
        imageLabel.Parent = surfaceUi;
        surfaceUi.Parent = bbPart;
    });
}
