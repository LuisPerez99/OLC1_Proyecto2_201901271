export class Nodo {
    private hijos: Nodo[];
    private padre: Nodo | null = null;
    constructor(etiqueta: string,terminal?: Object);
    constructor(private etiqueta: string, public terminal: Object) {
        this.hijos = [];
    }

    public getDot(): string {
        return `digraph AST {
        graph[fontname="Arial" labelloc="t" bgcolor="#252526"];
        node[fontname="Arial" fontsize="8" width="0" height="0" color="white" fontcolor="white"];
        edge[fontname="Arial" color="white"];${this.getNodes('i')}\n}`;
    }

    private getNodes(etiqueta: string): string {
        let dot = `\n\tnode_${etiqueta}[label = "${this.etiqueta}"];`;
        for(let i: number = 0; i < this.hijos.length; i ++) {
            dot += this.hijos[i].getNodes(etiqueta + i);
            dot += `\n\tnode_${etiqueta} -> node_${etiqueta + i};`
        }
        return dot;
    }

    public pushHijo(hijo: Nodo) {
        this.hijos.push(hijo);
    }
    public setPadre(padre: Nodo) {
        this.padre = padre;
    }
}