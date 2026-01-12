import React, { ReactComponent } from "@rbxts/react";
import { ContextActionService } from "@rbxts/services";

interface props {
	Text: string;
	OnClick: () => void;
	KeyCode?: Enum.KeyCode;
	Size?: UDim2;
}

@ReactComponent
export class DuButton extends React.Component<props> {
	protected willUnmount(): void {
		ContextActionService.UnbindAction(this.props.Text);
	}

	render() {
		const { props } = this;

		// Bind to shortkey if provided
		if (props.KeyCode !== undefined) {
			ContextActionService.BindAction(
				props.Text,
				(_, state) => {
					if (state === Enum.UserInputState.Begin) {
						props.OnClick();
					}
					return Enum.ContextActionResult.Pass;
				},
				false,
				props.KeyCode,
			);
		}

		return (
			<textbutton
				BackgroundColor3={Color3.fromRGB(66, 66, 66)}
				BorderSizePixel={0}
				Size={props.Size ?? new UDim2(0, 100, 0, 25)}
				TextColor3={Color3.fromRGB(255, 255, 255)}
				TextSize={14}
				Text={props.Text}
				AutoButtonColor={false}
				Event={{
					MouseEnter: (textButton) => {
						textButton.BackgroundColor3 = Color3.fromRGB(100, 100, 100);
					},
					MouseLeave: (textButton) => {
						textButton.BackgroundColor3 = Color3.fromRGB(66, 66, 66);
					},
					Activated: () => {
						props.OnClick();
					},
				}}
			>
				<uicorner CornerRadius={new UDim(0, 2)} />
				<uipadding
					PaddingBottom={new UDim(0, 1)}
					PaddingLeft={new UDim(0, 1)}
					PaddingRight={new UDim(0, 1)}
					PaddingTop={new UDim(0, 1)}
				/>
				<uitextsizeconstraint MaxTextSize={14} />
			</textbutton>
		);
	}
}
