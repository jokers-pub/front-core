import { Component, observer, ParserTemplate, RENDER_HANDLER } from "../../src";
import { getAst } from "../utils";

describe("Condition FOR loop", () => {
    it("numeric for works when render context is a reactive proxy", () => {
        // 渲染上下文为响应式 Proxy 时，循环变量 i 的写入不应触发依赖广播导致循环重入
        let rawOb: any = {
            components: {},
            model: { list: [] as any[] }
        };
        let ob = observer(rawOb);

        let root = document.createElement("div");
        let asts = getAst(`
            @for(let i = 1; i < 4; i++){
               <span>@i</span>
            }
        `);
        let templates = new ParserTemplate(asts, ob);
        templates.parser();
        templates.mount(root);

        expect(root.innerHTML).toEqual("<span>1</span><span>2</span><span>3</span>");
        expect(rawOb.i).toBeUndefined();
    });
});
