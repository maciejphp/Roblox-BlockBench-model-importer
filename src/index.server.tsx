import React, { StrictMode, useEffect, useState } from "@rbxts/react";
import { createRoot } from "@rbxts/react-roblox";
import { HttpService, Workspace } from "@rbxts/services";
import { DuAccordion } from "DebugUi/DuAccordion";
import { DuTextBox } from "DebugUi/DuTextBox.onstart";
import { Padding } from "DebugUi/Padding";
import { validateCubeData } from "Functions";
import  Object  from "@rbxts/object-utils";
import  {t}  from "@rbxts/t";
import { DuButton } from "DebugUi/DuButton";
import { CreateBBModel } from "CreateBBModel";

const ChangeHistoryService = game.GetService("ChangeHistoryService")
const Selection = game.GetService("Selection")

const toolbar = plugin.CreateToolbar("BB Models");
const button = toolbar.CreateButton("Block Bench model manager", "Import & edit models from Block Bench (Sigma Approved)", "rbxassetid://86289224177480");

const widgetInfo = new DockWidgetPluginGuiInfo(
	Enum.InitialDockState.Left,
	false,
	false,
	200,
	300,
	200,
	300
)
const widget = plugin.CreateDockWidgetPluginGuiAsync("BB Models", widgetInfo);
button.Click.Connect(() => {
	widget.Enabled = !widget.Enabled;
});
const root = createRoot(widget);

Selection.SelectionChanged.Connect(() => {
	const model = Selection.Get()[0] as Model | undefined;
	if (model === undefined || !model.IsA("Model") || !model.HasTag("BBModel")) return;

})


export function App() {
	const [errorMessage, setErrorMessage] = useState<string | undefined>();
	const [newModelData, setNewModelData] = useState<cubeDataInput[] | undefined>();

	const RenderModel = (modelData: cubeDataInput[]) => {

		// Create a new model to preview
		const recording = ChangeHistoryService.TryBeginRecording("Import Block Bench Model");
		if (recording === undefined) {
			setErrorMessage("Failed to begin undo recording. Cannot import model.");
			return;
		}
		const model = CreateBBModel(modelData);

		if (typeIs(model, "string")) {
			setErrorMessage(model);
			return;
		}

		model.PivotTo(Workspace.CurrentCamera!.CFrame.mul(new CFrame(0, 0, -50)));
		model.AddTag("BBModel");
		model.Parent = Workspace;

		ChangeHistoryService.FinishRecording(recording, Enum.FinishRecordingOperation.Commit);
	}

	const uniqueBlockNames = new Map<string, true>();
	if (newModelData !== undefined) {
		newModelData.forEach((cube) => {
			uniqueBlockNames.set(cube.Name.gsub("_", "")[0], true);
		});
	}

	return (
		<scrollingframe
			Size={new UDim2(1, 0, 1, 0)}
			BackgroundColor3={Color3.fromRGB(45, 45, 45)}
			ScrollBarThickness={6}
			CanvasSize={UDim2.fromScale(0, 1)}
			AutomaticCanvasSize={"Y"}
		>
			<Padding Padding={5} Top={10} />
			<uilistlayout Padding={new UDim(0, 5)} />

			<DuAccordion Title="Import Block Bench Model JSON" Size={new UDim2(1, 0, 0, 200)}>
				<uilistlayout Padding={new UDim(0, 5)} />
				<DuTextBox
					Size={new UDim2(1, 0, 0, 150)}
					Placeholder="JSON model data"
					InsideScrollFrame={true}
					OnUpdate={(text) => {
						// Validate JSON
						try {
							const object = HttpService.JSONDecode(text) as cubeDataInput[];
							if (!t.table(object)) throw "Invalid JSON structure";
							object.forEach((cube) => {
								const e = validateCubeData(cube);
								if (e !== undefined) throw e;
							});
							setNewModelData(object);
							setErrorMessage(undefined);
							return false;
						} catch (e) {
							setErrorMessage("Error: " + tostring(e));
							return true;
						}
					}}
				/>
				<DuButton
					Text="Update Model"
					OnClick={() => {
						if (newModelData !== undefined) {
							RenderModel(newModelData);
						}
					}}
				/>
			</DuAccordion>

			{/* Show error message if any */}
			{errorMessage !== undefined && (
				<textlabel
					TextColor3={Color3.fromRGB(204, 59, 59)}
					BackgroundTransparency={1}
					Text={errorMessage}
					Size={new UDim2(1, 0, 0, 20)}
					TextWrapped={true}
					TextSize={16}
					AutomaticSize={"Y"}
				/>
			)}

			{/* Configure texture ids */}
			{Object.entries(uniqueBlockNames).map(([name]) => {
				return (
					<frame BackgroundTransparency={1} Size={new UDim2(1, 0, 0, 50)}>
						<uilistlayout FillDirection={"Horizontal"} />
						<frame BackgroundTransparency={1} Size={UDim2.fromScale(0.5, 1)}>
							<uilistlayout />
							<textlabel
								BackgroundTransparency={1}
								Size={new UDim2(1, 0, 0.5, 0)}
								TextColor3={Color3.fromRGB(255, 255, 255)}
								TextSize={16}
								TextXAlignment={Enum.TextXAlignment.Left}
								Text={`Texture for ${name}: `}
							/>
							{/* <DuTextBox
								Placeholder="Texture Asset ID"
								OnlyAllowNumbers={true}
								Size={new UDim2(1, 0, 0.5, 0)}
								Text={tostring(newModelData!.Textures[name] ?? "")}
								OnUpdate={(text) => {
									const id = tonumber(text);
									if (id === undefined) return true;
									newModelData!.Textures[name] = id;
									setNewModelData({ ...newModelData! });
								}}
							/> */}
						</frame>
						<imagelabel
							Size={UDim2.fromScale(0.5, 1)}
							// Image={`rbxassetid://${newModelData!.Textures[name]}`}
						>
							<uiaspectratioconstraint />
						</imagelabel>
					</frame>
				);
			})}


		</scrollingframe>
	);
}

root.render(<StrictMode>{<App />}</StrictMode>);
