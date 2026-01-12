import React, { Component, ReactComponent } from "@rbxts/react";

interface props {
	Title?: string;
	IsOpen?: boolean;
	Size: UDim2;
	Position?: UDim2;
	AnchorPoint?: Vector2;
}

interface state {
	IsOpen: boolean;
}



@ReactComponent
export class DuAccordion extends Component<props, state> {
	constructor(props: props) {
		super(props);
		this.state = {
			IsOpen: this.props.IsOpen ?? true,
		};
	}

	render() {
		const { props } = this;

		return (
			<frame
				BackgroundColor3={Color3.fromRGB(50, 50, 50)}
				BorderSizePixel={0}
				Size={this.state.IsOpen ? props.Size : new UDim2(props.Size.X.Scale, props.Size.X.Offset, 0, 30)}
				ClipsDescendants={true}
				Position={props.Position}
				AnchorPoint={props.AnchorPoint}
			>
				{/* <Padding Padding={5} /> */}
				<uicorner CornerRadius={new UDim(0, 2)} />
				<uilistlayout />

				<textbutton BackgroundTransparency={1} Size={new UDim2(1, 0, 0, 25)} Text={""}>
					<uilistlayout FillDirection={"Horizontal"} />
					<frame BackgroundTransparency={1} Size={UDim2.fromScale(1, 1)}>
						<imagebutton
							Size={UDim2.fromScale(1, 1)}
							BackgroundTransparency={1}
							Image={"rbxassetid://113038153686326"}
							Rotation={this.state.IsOpen ? 0 : -90}
							Event={{
								Activated: () => this.setState({ IsOpen: !this.state.IsOpen }),
							}}
						/>
						<uiaspectratioconstraint />
					</frame>

					{props.Title !== undefined && (
						<textlabel
							BackgroundTransparency={1}
							Text={props.Title}
							TextSize={12}
							TextXAlignment={"Left"}
							TextColor3={new Color3(1, 1, 1)}
							Size={UDim2.fromScale(1, 1)}
						/>
					)}
				</textbutton>

				<frame BackgroundTransparency={1} Size={new UDim2(1, 0, 1, -30)}>
					{this.props.children}
				</frame>
			</frame>
		);
	}
}
