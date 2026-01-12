import React, { ReactComponent } from "@rbxts/react";


interface props {
	Padding: number;
	Top?: number;
	Bottom?: number;
	Left?: number;
	Right?: number;
}

@ReactComponent
export class Padding extends React.Component<props> {
	render(): React.Element | undefined {
		return (
			<uipadding
				PaddingTop={new UDim(0, this.props.Top ?? this.props.Padding)}
				PaddingBottom={new UDim(0, this.props.Bottom ?? this.props.Padding)}
				PaddingLeft={new UDim(0, this.props.Left ?? this.props.Padding)}
				PaddingRight={new UDim(0, this.props.Right ?? this.props.Padding)}
			/>
		);
	}
}
