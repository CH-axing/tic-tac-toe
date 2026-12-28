import { _decorator, Button, Component, Label, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('CellView')
export class CellView extends Component {
    @property(Label)
    txtMark: Label | null = null;

    row: number = 0;    //行
    col: number = 0;    //列
    mark: number = 0;   //当前 空0、X1、O2

    start() {
        this.node.on(Button.EventType.CLICK, this.onClick, this);
    }

    onClick() {
        if (this.mark !== 0) return;
        console.log(`点击格子：行${this.row},列${this.col}`);
    }

    setMark(val: number) {
        this.mark = val;
        if (val === 1) {
            this.txtMark!.string = "X";
        } else if (val === 2) {
            this.txtMark!.string = "O";
        } else {
            this.txtMark!.string = "";
        }
    }


}


