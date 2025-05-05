%{
    let { errores } = require('../utilidades/Salida');
    let { Errores } = require('../error/Errores');
    let { TipoError } = require('../error/TipoError');
%}

%lex

UNUSED          [\s\r\t]+
CONTENIDO       ([^\n\"\\]|\\.)

IDENTIFICADOR   [a-zA-Z_][a-zA-Z0-9_]*
CADENA          \"({CONTENIDO}*)\"
CARACTER        \'({CONTENIDO})\'
ENTERO          [0-9]+\b
DECIMAL         [0-9]+[.][0-9]+\b

COMMENT         \/\/.*
COMMENTMULTI    [/][*][^*]*[*]+([^/*][^*]*[*]+)*[/]

%%
\n              {}
{COMMENT}       {}
{COMMENTMULTI}  {}
{UNUSED}        {}

\\n   { return 'TK_ESCAPENEWLINE'; }
// '\\\'   { return 'TK_ESCAPEBACKSLASH'; }
// '\\''   { return 'TK_ESCAPEQUOTE'; }
// '\\t'   { return 'TK_ESCAPETAB'; }
// '\\''   { return 'TK_ESCAPESINGLEQUOTE'; }

'ingresar'  { return 'PR_INGRESAR'; }
'como'      { return 'PR_COMO'; }
'con'       { return 'PR_CON'; }
'valor'     { return 'PR_VALOR'; }

'entero'    { yytext = yytext.toLowerCase(); return 'PR_ENTERO'; }
'decimal'   { yytext = yytext.toLowerCase(); return 'PR_DECIMAL'; }
'booleano'  { yytext = yytext.toLowerCase(); return 'PR_BOOLEANO'; }
'caracter'  { yytext = yytext.toLowerCase(); return 'PR_CARACTER'; }
'cadena'    { yytext = yytext.toLowerCase(); return 'PR_CADENA'; }

'Lista'     { return 'PR_LISTA'; }

'inc'       { return 'PR_INC'; }
'dec'       { return 'PR_DEC'; }
'verdadero'     { return 'PR_VERDADERO'; }
'falso'         { return 'PR_FALSO'; }

'imprimir'      { return 'PR_IMPRIMIR'; }
'nl'            { return 'PR_NL'; }
'de lo contrario'   { return 'PR_DELOC'; }

'si'                { return 'PR_SI'; }
'entonces'          { return 'PR_ENTONCES'; }
'o si'              { return 'PR_OSI'; }

'segun'             { return 'PR_SEGUN'; }
'hacer'             { return 'PR_HACER'; }
'en caso de ser'    { return 'PR_ENCASO'; }
'detener'           { return 'PR_DETENER'; }

'para'          { return 'PR_PARA'; }
'hasta'         { return 'PR_HASTA'; }
'incremento'    { return 'PR_INCREMENTO'; }
'decremento'    { return 'PR_DECREMENTO'; }

'mientras'  { return 'PR_MIENTRAS'; }
'repetir'   { return 'PR_REPETIR'; }
'que'       { return 'PR_QUE'}

'detener'   { return 'PR_DETENER'; }
'continuar' { return 'PR_CONTINUAR'; }
'retornar'  { return 'PR_RETORNAR'; }

'funcion'       { return 'PR_FUNCION'; }
'parametros'    { return 'PR_PARAMETROS'; }
'procedimiento' { return 'PR_PROCEDIMIENTO'; }
'minuscula'     { return 'PR_MINUSCULA'; }
'mayuscula'     { return 'PR_MAYUSCULA'; }
'longitud'      { return 'PR_LONGITUD'; }
'truncar'       { return 'PR_TRUNCAR'; }
'redondear'     { return 'PR_REDONDEAR'; }
'tipo'          { return 'PR_TIPO'; }
'ejecutar'      { return 'PR_EJECUTAR'; }
'objeto'        { return 'PR_OBJETO'; }
'metodo'        { return 'PR_METODO'; }

'fin'               { return 'PR_FIN'; }

{IDENTIFICADOR} { return 'TK_IDENTIFICADOR'; }
{CADENA}        { yytext = yytext.substr(1,yyleng - 2); return 'TK_CADENA'; }
{CARACTER}      { yytext = yytext.substr(1,yyleng - 2); return 'TK_CARACTER'; }
{DECIMAL}       { return 'TK_DECIMAL'; }
{ENTERO}        { return 'TK_ENTERO'; }

'->' { return 'TK_ASIGN'; }

'+' { return 'TK_SUMA';}
'-' { return 'TK_MENOS'; }
'*' { return 'TK_MULTIPLICACION'; }
'/' { return 'TK_DIVISION'; }
'^' { return 'TK_POTENCIA'; }
'%' { return 'TK_MODULO'; }

'=='    { return 'TK_IGUAL'; }
'!='    { return 'TK_DIFERENTE'; }
'<='    { return 'TK_MENORIGUAL'; }
'>='    { return 'TK_MAYORIGUAL'; }
'>'     { return 'TK_MAYOR'; }
'<'     { return 'TK_MENOR'; }
'='     { return 'TK_SIGNIGUAL'; }

'&&'    { return 'TK_AND'; }
'||'    { return 'TK_OR'; }
'!'     { return 'TK_NOT'; }

'(' { return 'TK_PARIZQ'; }
')' { return 'TK_PARDER'; }
'[' { return 'TK_CORIZQ'; }
']' { return 'TK_CORDER'; }
',' { return 'TK_COMA'; }
'.' { return 'TK_PUNTO'; }

.               { errores.push(new Errores(`Caracter no reconocido "${yytext}"`, TipoError.LEXICO, yylloc.first_line, yylloc.first_column)); }
<<EOF>>         { return 'EOF'; }

/lex

%{
    const { Tipo } = require('../utilidades/Tipo');

    const { Declaracion } = require('../clases/instrucciones/Declaracion');
    const { Asignacion } = require('../clases/instrucciones/Asignacion');
    const { DecLista } = require('../clases/instrucciones/DecLista');
    const { Imprimir } = require('../clases/instrucciones/Imprimir');
    const { Si } = require('../clases/instrucciones/Si');
    const { SelMultiple } = require('../clases/instrucciones/SelMultiple');
    const { Para } = require('../clases/instrucciones/Para');
    const { Mientras } = require('../clases/instrucciones/Mientras');
    const { Repetir } = require('../clases/instrucciones/Repetir');
    const { Detener } = require('../clases/instrucciones/Detener');
    const { Continuar } = require('../clases/instrucciones/Continuar');
    const { Funcion } = require('../clases/instrucciones/Funcion');
    const { Procedimiento } = require('../clases/instrucciones/Procedimiento');
    const { Ejecutar } = require('../clases/instrucciones/Ejecutar');
    const { Objeto } = require('../clases/instrucciones/Objeto');
    const { Metodo } = require('../clases/instrucciones/Metodo');
    const { InstObjeto } = require('../clases/instrucciones/InstObjeto');
    const { ModListas } = require('../clases/instrucciones/ModListas');

    const { Primitivo } = require('../clases/expresiones/Primitivo');
    const { AccesoId } = require('../clases/expresiones/AccesoId');
    const { AccesoLista } = require('../clases/expresiones/AccesoLista');
    const { Aritmetica } = require('../clases/expresiones/Aritmetica');
    const { Relacional } = require('../clases/expresiones/Relacional');
    const { Logica } = require('../clases/expresiones/Logica');
    const { Casteo } = require('../clases/expresiones/Casteo');
    const { Incremento } = require('../clases/expresiones/Incremento');
    const { Decremento } = require('../clases/expresiones/Decremento');
    const { Retorno } = require('../clases/expresiones/Retorno');
    const { Minuscula } = require('../clases/expresiones/Minuscula');
    const { Mayuscula } = require('../clases/expresiones/Mayuscula');
    const { Longitud } = require('../clases/expresiones/Longitud');
    const { Truncar } = require('../clases/expresiones/Truncar');
    const { Redondear } = require('../clases/expresiones/Redondear');
    const { TipoDato } = require('../clases/expresiones/TipoDato');
%}

%left 'TK_OR'
%left 'TK_AND'
%right 'TK_NOT'
%left 'TK_IGUAL' 'TK_DIFERENTE'
%left 'TK_MENOR' 'TK_MENORIGUAL' 'TK_MAYOR' 'TK_MAYORIGUAL'
%left 'TK_SUMA' 'TK_MENOS'
%left 'TK_MULTIPLICACION' 'TK_DIVISION' 'TK_MODULO'
%nonassoc 'TK_POTENCIA'
%right TK_NEGACIONUNARIA

%start INICIO
%%

INICIO :
    INSTRUCCIONES EOF   { return $1; }  |
    EOF                 { return []; }  ;

INSTRUCCIONES : 
    INSTRUCCIONES INSTRUCCION   { $$.push($2); }   |
    INSTRUCCION                 { $$ = [$1]; }     ;

INSTRUCCION :
    DECLARACION         { $$ = $1; }   |
    ASIGNACION          { $$ = $1; }   |
    INCREMENTO          { $$ = $1; }   |
    DECREMENTO          { $$ = $1; }   |
    SI                  { $$ = $1; }   |
    SEL_MULTIPLE        { $$ = $1; }   |
    PARA                { $$ = $1; }   |
    MIENTRAS            { $$ = $1; }   |
    REPETIR             { $$ = $1; }   |
    DETENER             { $$ = $1; }   |
    CONTINUAR           { $$ = $1; }   |
    RETORNO             { $$ = $1; }   |
    FUNCION             { $$ = $1; }   |
    PROCEDIMIENTO       { $$ = $1; }   |
    EJECUTAR            { $$ = $1; }   |
    OBJETO              { $$ = $1; }   |
    INST_OBJETO         { $$ = $1; }   |
    ACCESO_OBJ          { $$ = $1; }   |
    METODO_OBJ          { $$ = $1; }   |
    IMPRIMIR            { $$ = $1; }   |
    DEC_LISTA           { $$ = $1; }   |
    ACCESO_LISTA        { $$ = $1; }   |
    MOD_LISTA           { $$ = $1; }   |
    error               { 
        console.log("Error de sintaxis en la línea: ", this._$.first_line, "columna: ", this._$.first_column, "no se esperaba: ", yytext);
        errores.push(new Errores(`No se esperaba "${yytext}"`, TipoError.SINTACTICO, this._$.first_line, this._$.first_column));
    } 
    ;

DECLARACION :
    PR_INGRESAR LISTA_VARIABLES PR_COMO TIPO PR_CON PR_VALOR EXPRESION  { $$ = new Declaracion(@1.first_line, @1.first_column, $2, $4, $7); }  |
    PR_INGRESAR LISTA_VARIABLES PR_COMO TIPO { 
        if ($4 === Tipo.ENTERO) {
            let valores = [];
            for (let i = 0; i < $2.length; i++) {
                let valor = new Primitivo(@1.first_line, @1.first_column, 0, $4);
                valores.push(valor);
            }
            $$ = new Declaracion(@1.first_line, @1.first_column, $2, $4, valores); 
        }
        if ($4 === Tipo.DECIMAL) {
            let valores = [];
            for (let i = 0; i < $2.length; i++) {
                let valor = new Primitivo(@1.first_line, @1.first_column, 0.0, $4);
                valores.push(valor);
            }
            $$ = new Declaracion(@1.first_line, @1.first_column, $2, $4, valores); 
        }
        if ($4 === Tipo.CADENA) {
            let valores = [];
            for (let i = 0; i < $2.length; i++) {
                let valor = new Primitivo(@1.first_line, @1.first_column, "", $4);
                valores.push(valor);
            }
            $$ = new Declaracion(@1.first_line, @1.first_column, $2, $4, valores); 
        }
        if ($4 === Tipo.BOOLEANO) {
            let valores = [];
            for (let i = 0; i < $2.length; i++) {
                let valor = new Primitivo(@1.first_line, @1.first_column, 'verdadero', $4);
                valores.push(valor);
            }
            $$ = new Declaracion(@1.first_line, @1.first_column, $2, $4, valores); 
        }
        if ($4 === Tipo.CARACTER) {
            let valores = [];
            for (let i = 0; i < $2.length; i++) {
                let valor = new Primitivo(@1.first_line, @1.first_column, '\u0000', $4);
                valores.push(valor);
            }
            $$ = new Declaracion(@1.first_line, @1.first_column, $2, $4, valores); 
        }
    }    |
    PR_INGRESAR TK_IDENTIFICADOR PR_COMO TIPO PR_CON PR_VALOR EXPRESION  { $$ = new Declaracion(@1.first_line, @1.first_column, $2, $4, $7); }  |
    PR_INGRESAR TK_IDENTIFICADOR PR_COMO TIPO  { 
        if ($4 === Tipo.ENTERO) {
            let valor = new Primitivo(@1.first_line, @1.first_column, 0, $4);
            $$ = new Declaracion(@1.first_line, @1.first_column, $2, $4, valor); 
        }
        if ($4 === Tipo.DECIMAL) {
            let valor = new Primitivo(@1.first_line, @1.first_column, 0.0, $4);
            $$ = new Declaracion(@1.first_line, @1.first_column, $2, $4, valor); 
        }
        if ($4 === Tipo.CADENA) {
            let valor = new Primitivo(@1.first_line, @1.first_column, "", $4);
            $$ = new Declaracion(@1.first_line, @1.first_column, $2, $4, valor); 
        }
        if ($4 === Tipo.BOOLEANO) {
            let valor = new Primitivo(@1.first_line, @1.first_column, 'verdadero', $4);
            $$ = new Declaracion(@1.first_line, @1.first_column, $2, $4, valor); 
        }
        if ($4 === Tipo.CARACTER) {
            let valor = new Primitivo(@1.first_line, @1.first_column, '\u0000', $4);
            $$ = new Declaracion(@1.first_line, @1.first_column, $2, $4, valor); 
        }
    }  ;

ASIGNACION : 
    TK_IDENTIFICADOR TK_ASIGN EXPRESION { $$ = new Asignacion(@1.first_line, @1.first_column, $1, $3) } |
    LISTA_VARIABLES TK_ASIGN EXPRESION { $$ = new Asignacion(@1.first_line, @1.first_column, $1, $3) } ;

LISTA_VARIABLES :
    LISTA_VARIABLES TK_COMA TK_IDENTIFICADOR { $$ = $1; $$.push($3); } |
    TK_IDENTIFICADOR { $$ = [$1]; } ;

DEC_LISTA :
    PR_INGRESAR PR_LISTA TK_PARIZQ EXPRESION TK_COMA TIPO TK_PARDER TK_IDENTIFICADOR TK_ASIGN EXPRESION {
        $$ = new DecLista(@1.first_line, @1.first_column, $4, $6, $8, $10);
    }   ;

MOD_LISTA :
    TK_IDENTIFICADOR INDICES TK_SIGNIGUAL EXPRESION { $$ = new ModListas(@1.first_line, @1.first_column, $1, $2, $4); }   ;

SEL_MULTIPLE :
    PR_SEGUN EXPRESION PR_HACER LISTA_CASOS PR_FIN PR_SEGUN { $$ = new SelMultiple(@1.first_line, @1.first_column, $2, $4, null); }   ;

LISTA_CASOS :
    LISTA_CASOS CASO { $$ = $1; $$.push($2); } |
    CASO { $$ = [$1]; } ;

CASO :
    PR_DELOC PR_ENTONCES INSTRUCCIONES { $$ = {  condicion: null, instrucciones: $3 }; }   |
    PR_ENCASO EXPRESION PR_ENTONCES INSTRUCCIONES { $$ = { condicion: $2, instrucciones: $4 }; } ;

SI :
    PR_SI EXPRESION PR_ENTONCES INSTRUCCIONES OSI PR_FIN PR_SI { $$ = new Si(@1.first_line, @1.first_column, $2, $4, $5); }   |
    PR_SI EXPRESION PR_ENTONCES INSTRUCCIONES PR_DELOC INSTRUCCIONES PR_FIN PR_SI{ $$ = new Si(@1.first_line, @1.first_column, $2, $4, $6); }   |
    PR_SI EXPRESION PR_ENTONCES INSTRUCCIONES PR_FIN PR_SI { $$ = new Si(@1.first_line, @1.first_column, $2, $4, null); }   ;

OSI :
    PR_OSI EXPRESION PR_ENTONCES INSTRUCCIONES OSI { $$ = new Si(@1.first_line, @1.first_column, $2, $4, $5); }   |
    PR_OSI EXPRESION PR_ENTONCES INSTRUCCIONES { $$ = new Si(@1.first_line, @1.first_column, $2, $4, null); }   |
    PR_DELOC INSTRUCCIONES { $$ = $2; }   ;

PARA :
    PR_PARA TK_IDENTIFICADOR TK_ASIGN EXPRESION PR_HASTA EXPRESION PR_CON PR_INCREMENTO INCREMENTO PR_HACER INSTRUCCIONES PR_FIN PR_PARA {
        $$ = new Para(
            @1.first_line,
            @1.first_column,
            new Declaracion(@1.first_line, @1.first_column, $2, Tipo.ENTERO, $4),
            $6,
            $9,
            true,
            $11
        );
    }   |
    PR_PARA TK_IDENTIFICADOR TK_ASIGN EXPRESION PR_HASTA EXPRESION PR_CON PR_DECREMENTO DECREMENTO PR_HACER INSTRUCCIONES PR_FIN PR_PARA {
        $$ = new Para(
            @1.first_line,
            @1.first_column,
            new Declaracion(@1.first_line, @1.first_column, $2, Tipo.ENTERO, $4),
            $6,
            $9,
            false,
            $11
        );
    }   ;

MIENTRAS :
    PR_MIENTRAS EXPRESION PR_HACER INSTRUCCIONES PR_FIN PR_MIENTRAS { $$ = new Mientras(@1.first_line, @1.first_column, $2, $4); }   ;

REPETIR :
    PR_REPETIR INSTRUCCIONES PR_HASTA PR_QUE EXPRESION { $$ = new Repetir(@1.first_line, @1.first_column, $5, $2); }   ;

DETENER :
    PR_DETENER { $$ = new Detener(@1.first_line, @1.first_column); }   ;

CONTINUAR :
    PR_CONTINUAR { $$ = new Continuar(@1.first_line, @1.first_column); }   ;

PROCEDIMIENTO :
    PR_PROCEDIMIENTO TK_IDENTIFICADOR INSTRUCCIONES PR_FIN PR_PROCEDIMIENTO {  
        $$ = new Procedimiento(@1.first_line, @1.first_column, $2, null, $3);
    }   |
    PR_PROCEDIMIENTO TK_IDENTIFICADOR PR_CON PR_PARAMETROS TK_PARIZQ LISTA_PARAMETROS TK_PARDER INSTRUCCIONES PR_FIN PR_PROCEDIMIENTO {
        $$ = new Procedimiento(@1.first_line, @1.first_column, $2, $6, $8);
    }   ;

OBJETO :
    PR_OBJETO TK_IDENTIFICADOR TK_PARIZQ ATRIBUTOS TK_PARDER { $$ = new Objeto(@1.first_line, @1.first_column, $2, $4); }   ;

ATRIBUTOS :
    ATRIBUTOS ATRIBUTO { $$ = $1; $$.push($2); }    |
    ATRIBUTO { $$ = [$1]; }   ;

ATRIBUTO :
    TK_IDENTIFICADOR TIPO { 
        if ($2 === Tipo.ENTERO) {
            let valor = new Primitivo(@1.first_line, @1.first_column, 0, $2);
            $$ = new Declaracion(@1.first_line, @1.first_column, $1, $2, valor); 
        }
        if ($2 === Tipo.DECIMAL) {
            let valor = new Primitivo(@1.first_line, @1.first_column, 0.0, $2);
            $$ = new Declaracion(@1.first_line, @1.first_column, $1, $2, valor); 
        }
        if ($2 === Tipo.CADENA) {
            let valor = new Primitivo(@1.first_line, @1.first_column, "", $2);
            $$ = new Declaracion(@1.first_line, @1.first_column, $1, $2, valor); 
        }
        if ($2 === Tipo.BOOLEANO) {
            let valor = new Primitivo(@1.first_line, @1.first_column, 'verdadero', $2);
            $$ = new Declaracion(@1.first_line, @1.first_column, $1, $2, valor); 
        }
        if ($2 === Tipo.CARACTER) {
            let valor = new Primitivo(@1.first_line, @1.first_column, '\u0000', $2);
            $$ = new Declaracion(@1.first_line, @1.first_column, $1, $2, valor); 
        }
    } ;

METODO_OBJ :
    TK_IDENTIFICADOR TK_ASIGN PR_METODO TK_IDENTIFICADOR INSTRUCCIONES PR_FIN PR_METODO { $$ = new Metodo(@1.first_line, @1.first_column, $1, $4, null, $5); }   |
    TK_IDENTIFICADOR TK_ASIGN PR_METODO TK_IDENTIFICADOR PR_CON PR_PARAMETROS TK_PARIZQ LISTA_PARAMETROS TK_PARDER INSTRUCCIONES PR_FIN PR_METODO { $$ = new Metodo(@1.first_line, @1.first_column, $1, $4, $8, $10); }   ;

INST_OBJETO :
    PR_INGRESAR PR_OBJETO TK_IDENTIFICADOR TK_IDENTIFICADOR TK_ASIGN TK_IDENTIFICADOR EXPRESION { 
        console.log("lista:", $7);
        $$ = new InstObjeto(@1.first_line, @1.first_column, $3, $4, $7);
    }   ;

ACCESO_OBJ :
    TK_IDENTIFICADOR TK_PUNTO TK_IDENTIFICADOR |
    TK_EJECUTAR TK_IDENTIFICADOR TK_PUNTO TK_IDENTIFICADOR TK_PARIZQ TK_PARDER |
    TK_EJECUTAR TK_IDENTIFICADOR TK_PUNTO TK_IDENTIFICADOR TK_PARIZQ EXPRESION TK_PARDER ;

IMPRIMIR :
    PR_IMPRIMIR EXPRESION { $$ = new Imprimir(@1.first_line, @1.first_column, $2, false); }   |
    PR_IMPRIMIR PR_NL EXPRESION { $$ = new Imprimir(@1.first_line, @1.first_column, $3, true); }   ;


LISTA_PARAMETROS :
    LISTA_PARAMETROS TK_COMA PARAMETRO { $$ = $1; $$.push($3); }  |
    PARAMETRO { $$ = [$1]; }   ;

PARAMETRO :
    TK_IDENTIFICADOR TIPO { 
        if ($2 === Tipo.ENTERO) {
            let valor = new Primitivo(@1.first_line, @1.first_column, 0, $2);
            $$ = new Declaracion(@1.first_line, @1.first_column, $1, $2, valor); 
        }
        if ($2 === Tipo.DECIMAL) {
            let valor = new Primitivo(@1.first_line, @1.first_column, 0.0, $2);
            $$ = new Declaracion(@1.first_line, @1.first_column, $1, $2, valor); 
        }
        if ($2 === Tipo.CADENA) {
            let valor = new Primitivo(@1.first_line, @1.first_column, "", $2);
            $$ = new Declaracion(@1.first_line, @1.first_column, $1, $2, valor); 
        }
        if ($2 === Tipo.BOOLEANO) {
            let valor = new Primitivo(@1.first_line, @1.first_column, 'verdadero', $2);
            $$ = new Declaracion(@1.first_line, @1.first_column, $1, $2, valor); 
        }
        if ($2 === Tipo.CARACTER) {
            let valor = new Primitivo(@1.first_line, @1.first_column, '\u0000', $2);
            $$ = new Declaracion(@1.first_line, @1.first_column, $1, $2, valor); 
        }
     } ;

INCREMENTO :
    PR_INC TK_PARIZQ EXPRESION TK_PARDER { $$ = new Incremento(@1.first_line, @1.first_column, $3); } |
    TK_IDENTIFICADOR TK_SUMA TK_SUMA {
        $$ = new Incremento(@1.first_line, @1.first_column, new AccesoId(@1.first_line, @1.first_column, $1));
    } ;

DECREMENTO :
    PR_DEC TK_PARIZQ EXPRESION TK_PARDER { $$ = new Decremento(@1.first_line, @1.first_column, $3); } |
    TK_IDENTIFICADOR TK_MENOS TK_MENOS {
        $$ = new Decremento(@1.first_line, @1.first_column, new AccesoId(@1.first_line, @1.first_column, $1)); 
    } ;

EXPRESION :
    EJECUTAR                        { $$ = $1; }                                                                    |
    ARITMETICAS                     { $$ = $1; }                                                                    |
    RELACIONALES                    { $$ = $1; }                                                                    |
    LOGICOS                         { $$ = $1; }                                                                    |
    LISTA                           { $$ = $1; }                                                                    |
    CASTEO                          { $$ = $1; }                                                                    |
    MINUSCULA                       { $$ = $1; }                                                                    |
    MAYUSCULA                       { $$ = $1; }                                                                    |
    LONGITUD                        { $$ = $1; }                                                                    |
    TRUNCAR                         { $$ = $1; }                                                                    |
    REDONDEAR                       { $$ = $1; }                                                                    |
    TIPODATO                        { $$ = $1; }                                                                    |
    TK_IDENTIFICADOR                { $$ = new AccesoId(@1.first_line, @1.first_column, $1); }                      |
    ACCESO_LISTA                    { $$ = $1; }                                                                    |
    PR_VERDADERO                    { $$ = new Primitivo(@1.first_line, @1.first_column, $1, Tipo.BOOLEANO); }      |
    PR_FALSO                        { $$ = new Primitivo(@1.first_line, @1.first_column, $1, Tipo.BOOLEANO); }      |
    TK_CADENA                       { $$ = new Primitivo(@1.first_line, @1.first_1column, $1, Tipo.CADENA); }       |
    TK_CARACTER                     { $$ = new Primitivo(@1.first_line, @1.first_column, $1, Tipo.CARACTER); }      |
    TK_DECIMAL                      { $$ = new Primitivo(@1.first_line, @1.first_column, $1, Tipo.DECIMAL); }       |
    TK_ENTERO                       { $$ = new Primitivo(@1.first_line, @1.first_column, $1, Tipo.ENTERO); }        |
    TK_PARIZQ EXPRESION TK_PARDER   { $$ = $2; }                                                                    |
    RETORNO                         { $$ = $1; }                                                                    ;

ARITMETICAS :
    EXPRESION TK_SUMA EXPRESION { $$ = new Aritmetica(@1.first_line, @1.first_column, $1, '+', $3); } |
    EXPRESION TK_MENOS EXPRESION { $$ = new Aritmetica(@1.first_line, @1.first_column, $1, '-', $3); } |
    EXPRESION TK_MULTIPLICACION EXPRESION { $$ = new Aritmetica(@1.first_line, @1.first_column, $1, '*', $3); } |
    EXPRESION TK_DIVISION EXPRESION {  $$ = new Aritmetica(@1.first_line, @1.first_column, $1, '/', $3); } |
    EXPRESION TK_POTENCIA EXPRESION { $$ = new Aritmetica(@1.first_line, @1.first_column, $1, '^', $3); } |
    EXPRESION TK_MODULO EXPRESION   { $$ = new Aritmetica(@1.first_line, @1.first_column, $1, '%', $3); } |
    TK_MENOS EXPRESION %prec TK_NEGACIONUNARIA  { $$ = new Aritmetica(@1.first_line, @1.first_column, undefined, $1, $2); } ;

EJECUTAR :
    PR_EJECUTAR TK_IDENTIFICADOR TK_PUNTO TK_IDENTIFICADOR TK_PARIZQ EXPRESION TK_PARDER { $$ = new Ejecutar(@1.first_line, @1.first_column, $2, $4, $6); }   |
    PR_EJECUTAR TK_IDENTIFICADOR TK_PUNTO TK_IDENTIFICADOR TK_PARIZQ TK_PARDER  { $$ = new Ejecutar(@1.first_line, @1.first_column, $2, $4, null); }   |
    PR_EJECUTAR TK_IDENTIFICADOR TK_PARIZQ EXPRESION TK_PARDER { $$ = new Ejecutar(@1.first_line, @1.first_column, null, $2, $4); }   |
    PR_EJECUTAR TK_IDENTIFICADOR TK_PARIZQ TK_PARDER { $$ = new Ejecutar(@1.first_line, @1.first_column, null, $2, null); }   |
    TK_IDENTIFICADOR TK_PARIZQ EXPRESION TK_PARDER { $$ = new Ejecutar(@1.first_line, @1.first_column, null, $1, $3); }   |
    TK_IDENTIFICADOR TK_PARIZQ TK_PARDER { $$ = new Ejecutar(@1.first_line, @1.first_column, null, $1, null); }   ;

MINUSCULA :
    PR_MINUSCULA TK_PARIZQ EXPRESION TK_PARDER { $$ = new Minuscula(@1.first_line, @1.first_column, $3); }   ;

MAYUSCULA :
    PR_MAYUSCULA TK_PARIZQ EXPRESION TK_PARDER { $$ = new Mayuscula(@1.first_line, @1.first_column, $3); }   ;

LONGITUD :
    PR_LONGITUD TK_PARIZQ EXPRESION TK_PARDER { $$ = new Longitud(@1.first_line, @1.first_column, $3); }   ;

TRUNCAR :
    PR_TRUNCAR TK_PARIZQ EXPRESION TK_PARDER { $$ = new Truncar(@1.first_line, @1.first_column, $3); }   ;

REDONDEAR :
    PR_REDONDEAR TK_PARIZQ EXPRESION TK_PARDER { $$ = new Redondear(@1.first_line, @1.first_column, $3); }   ;
    
TIPODATO :
    PR_TIPO TK_PARIZQ EXPRESION TK_PARDER { $$ = new TipoDato(@1.first_line, @1.first_column, $3); }   ;

RELACIONALES :
    EXPRESION TK_IGUAL EXPRESION { $$ = new Relacional(@1.first_line, @1.first_column, $1, $2, $3); }   |
    EXPRESION TK_DIFERENTE EXPRESION { $$ = new Relacional(@1.first_line, @1.first_column, $1, $2, $3); }   |
    EXPRESION TK_MENOR EXPRESION { $$ = new Relacional(@1.first_line, @1.first_column, $1, $2, $3); }   |
    EXPRESION TK_MAYOR EXPRESION { $$ = new Relacional(@1.first_line, @1.first_column, $1, $2, $3); }   |
    EXPRESION TK_MENORIGUAL EXPRESION { $$ = new Relacional(@1.first_line, @1.first_column, $1, $2, $3); }  |
    EXPRESION TK_MAYORIGUAL EXPRESION {  $$ = new Relacional(@1.first_line, @1.first_column, $1, $2, $3); } ;

LOGICOS :
    EXPRESION TK_AND EXPRESION { $$ = new Logica(@1.first_line, @1.first_column, $1, $2, $3); }  |
    EXPRESION TK_OR EXPRESION { $$ = new Logica(@1.first_line, @1.first_column, $1, $2, $3); }  |
    TK_NOT EXPRESION { $$ = new Logica(@1.first_line, @1.first_column, undefined, $1, $2); }  ;

LISTA :
    LISTA TK_COMA EXPRESION { $$ = $1; $$.push($3); } |
    EXPRESION { $$ = [$1]; } ;

CASTEO :
    TK_PARIZQ TIPO TK_PARDER EXPRESION { $$ = new Casteo(@1.first_line, @1.first_column, $2, $4); }  ;

BOOLEANO :
    PR_VERDADERO { $$ = "verdadero"; } |
    PR_FALSO     { $$ = "falso"; } ;

FUNCION :
    PR_FUNCION TK_IDENTIFICADOR TIPO INSTRUCCIONES PR_FIN PR_FUNCION {
        $$ = new Funcion(@1.first_line, @1.first_column, $2, $3, null, $4);
    }   |
    PR_FUNCION TK_IDENTIFICADOR TIPO PR_CON PR_PARAMETROS TK_PARIZQ LISTA_PARAMETROS TK_PARDER INSTRUCCIONES PR_FIN PR_FUNCION {
        $$ = new Funcion(@1.first_line, @1.first_column, $2, $3, $7, $9);

    }   ;


ACCESO_LISTA :
    TK_IDENTIFICADOR INDICES { console.log($2); $$ = new AccesoLista(@1.first_line, @1.first_column, $1, $2) }   ;

INDICES :
    INDICES INDICE { $$ = $1; $$.push($2); } |
    INDICE { $$ = [$1]; } ;

INDICE :
    TK_CORIZQ EXPRESION TK_CORDER { $$ = $2; }   ;

RETORNO :
    PR_RETORNAR EXPRESION { $$ = new Retorno(@1.first_line, @1.first_column, $2); }   |
    PR_RETORNAR { $$ = new Retorno(@1.first_line, @1.first_column, null); }   ;

TIPO :
    PR_ENTERO         { $$ = Tipo.ENTERO; }     |
    PR_DECIMAL        { $$ = Tipo.DECIMAL; }    |
    PR_BOOLEANO       { $$ = Tipo.BOOLEANO; }   |
    PR_CARACTER       { $$ = Tipo.CARACTER; }   |
    PR_CADENA         { $$ = Tipo.CADENA; }     ;
