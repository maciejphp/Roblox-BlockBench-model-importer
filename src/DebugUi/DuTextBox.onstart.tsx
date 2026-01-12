import { Janitor } from "@rbxts/janitor";
import React, { ReactComponent } from "@rbxts/react";

interface props {
	Text?: string | number;
	OnUpdate: (newValue: string) => boolean | void;
	Size?: UDim2;
	OnlyAllowNumbers?: boolean;
	Placeholder?: string;
	InsideScrollFrame?: boolean;
}

@ReactComponent
export class DuTextBox extends React.Component<props> {
	Janitor = new Janitor();

	componentWillUnmount(): void {
		this.Janitor.Destroy();
	}

	render() {
		const { props } = this;

		if (props.InsideScrollFrame === true) {
			return (
				<scrollingframe
					BackgroundTransparency={1}
					AutomaticCanvasSize={"Y"}
					ScrollingDirection={"Y"}
					Size={this.props.Size}
					CanvasSize={UDim2.fromScale(1, 1)}
					ScrollBarThickness={6}
				>
					<uipadding PaddingLeft={new UDim(0, 3)} PaddingRight={new UDim(0, 3)} />
					<textbox
						BackgroundColor3={Color3.fromRGB(66, 66, 66)}
						BorderSizePixel={0}
						PlaceholderColor3={Color3.fromRGB(178, 178, 178)}
						Size={new UDim2(1, 0, 100, 0)}
						Text={tostring(this.props.Text ?? "")}
						TextColor3={Color3.fromRGB(44, 201, 255)}
						TextSize={14}
						TextWrapped={true}
						TextXAlignment={Enum.TextXAlignment.Left}
						ClearTextOnFocus={false}
						PlaceholderText={props.Placeholder ?? ""}
						TextYAlignment={"Top"}
						Event={{
							Focused: (textBox) => {
								this.Janitor.Add(
									textBox.GetPropertyChangedSignal("Text").Connect(() => {
										if (props.OnlyAllowNumbers === true) {
											const text = tonumber(textBox.Text);
											if (text === undefined) {
												textBox.TextColor3 = Color3.fromRGB(204, 59, 59);
											} else {
												const hasError = props.OnUpdate(textBox.Text);
												if (hasError !== undefined) {
													textBox.TextColor3 = hasError
														? Color3.fromRGB(204, 59, 59)
														: Color3.fromRGB(44, 201, 255);
												}
											}
										} else {
											const hasError = props.OnUpdate(textBox.Text);
											if (hasError !== undefined) {
												textBox.TextColor3 = hasError
													? Color3.fromRGB(204, 59, 59)
													: Color3.fromRGB(44, 201, 255);
											}
										}
									}),
								);
							},
							FocusLost: () => {
								this.Janitor.Cleanup();
							},
						}}
					>
						<uicorner CornerRadius={new UDim(0, 2)} />
					</textbox>
				</scrollingframe>
			);
		}

		return (
			<textbox
				BackgroundColor3={Color3.fromRGB(66, 66, 66)}
				BorderSizePixel={0}
				PlaceholderColor3={Color3.fromRGB(178, 178, 178)}
				Size={this.props.Size ?? new UDim2(0, 100, 0, 25)}
				Text={tostring(this.props.Text ?? "")}
				TextColor3={Color3.fromRGB(44, 201, 255)}
				TextSize={14}
				TextWrapped={true}
				TextXAlignment={Enum.TextXAlignment.Left}
				ClearTextOnFocus={false}
				PlaceholderText={props.Placeholder ?? ""}
				Event={{
					Focused: (textBox) => {
						this.Janitor.Add(
							textBox.GetPropertyChangedSignal("Text").Connect(() => {
								if (props.OnlyAllowNumbers === true) {
									const text = tonumber(textBox.Text);
									if (text === undefined) {
										textBox.TextColor3 = Color3.fromRGB(204, 59, 59);
									} else {
										const hasError = props.OnUpdate(textBox.Text);
										if (hasError !== undefined) {
											textBox.TextColor3 = hasError
												? Color3.fromRGB(204, 59, 59)
												: Color3.fromRGB(44, 201, 255);
										}
									}
								} else {
									const hasError = props.OnUpdate(textBox.Text);
									if (hasError !== undefined) {
										textBox.TextColor3 = hasError
											? Color3.fromRGB(204, 59, 59)
											: Color3.fromRGB(44, 201, 255);
									}
								}
							}),
						);
					},
					FocusLost: () => {
						this.Janitor.Cleanup();
					},
				}}
			>
				<uicorner CornerRadius={new UDim(0, 2)} />
				<uipadding PaddingLeft={new UDim(0, 3)} PaddingRight={new UDim(0, 3)} />
			</textbox>
		);
	}
}
