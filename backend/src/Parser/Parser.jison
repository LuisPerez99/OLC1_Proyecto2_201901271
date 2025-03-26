%{

%}

%lex

UNUSED          [\s\r\t]+
COMMENT         \/\/[^\n]*\n
COMMENTMULTI    \/\*([^*]|\*[^/])*\*\/

ENTERO          [0-9]+\b
DECIMAL         [0-9]+\.[0-9]+
BOOLEANO        true|false
IDENTIFICADOR   [a-zA-Z_][a-zA-Z0-9_]*
CARACTER        \'[a-zA-Z0-9_]\'
CADENA          \"[a-zA-Z0-9_]*\"

%%
\n              {}
{UNUSED}        {}
{COMMENT}       {}
{COMMENTMULTI}  {}

"\\n"   { return 'TK_ESCAPENEWLINE'; }
"\\\"   { return 'TK_ESCAPEBACKSLASH'; }
"\\""   { return 'TK_ESCAPEQUOTE'; }
"\\t"   { return 'TK_ESCAPETAB'; }
"\\'"   { return 'TK_ESCAPESINGLEQUOTE'; }

{ENTERO}        { return 'TK_ENTERO'; }
{DECIMAL}       { return 'TK_DECIMAL'; }
{BOOLEANO}      { return 'TK_BOOLEANO'; }
{IDENTIFICADOR} { return 'TK_IDENTIFICADOR'; }
{CARACTER}      { return 'TK_CARACTER'; }
{CADENA}        { return 'TK_CADENA'; }

"+" { return 'TK_SUMA'; }
"-" { return 'TK_MENOS'; }
"*" { return 'TK_MULTIPLICACION'; }
"/" { return 'TK_DIVISION'; }
"^" { return 'TK_POTENCIA'; }
"%" { return 'TK_MODULO'; }

"=="    { return 'TK_IGUAL'; }
"!="    { return 'TK_DIFERENTE'; }
"<"     { return 'TK_MENOR'; }
"<="    { return 'TK_MENORIGUAL'; }
">"     { return 'TK_MAYOR'; }
">="    { return 'TK_MAYORIGUAL'; }

"||"    { return 'TK_OR'; }
"&&"    { return 'TK_AND'; }
"!"     { return 'TK_NOT'; }

"(" { return 'TK_PARIZQ'; }
")" { return 'TK_PARDER'; }

"ingresar"  { return 'PR_INGRESAR'; }
"como"      { return 'PR_COMO'; }
"con"       { return 'PR_CON'; }
"valor"     { return 'PR_VALOR'; }
"Entero"    { return 'PR_ENTERO'; }
"Decimal"   { return 'PR_DECIMAL'; }
"Booleano"  { return 'PR_BOOLEANO'; }
"Caracter"  { return 'PR_CARACTER'; }
"Cadena"    { return 'PR_CADENA'; }
"inc"       { return 'PR_INC'; }
"dec"       { return 'PR_DEC'; }
"Lista"     { return 'PR_LISTA'; }

"si"                { return 'PR_SI'; }
"entonces"          { return 'PR_ENTONCES'; }
"de lo contrario"   { return 'PR_DELOC'; }
"o si"              { return 'PR_OSI'; }
"fin"               { return 'PR_FIN'; }

"segun"             { return 'PR_SEGUN'; }
"hacer"             { return 'PR_HACER'; }
"en caso de ser"    { return 'PR_ENCASO'; }
"detener"           { return 'PR_DETENER'; }

"para"          { return 'PR_PARA'; }
"hasta"         { return 'PR_HASTA'; }
"incremento"    { return 'PR_INCREMENTO'; }

"mientras"  { return 'PR_MIENTRAS'; }
"repetir"   { return 'PR_REPETIR'; }
"hasta que" { return 'PR_HASTAQUE'; }

"detener"   { return 'PR_DETENER'; }
"continuar" { return 'PR_CONTINUAR'; }
"retornar"  { return 'PR_RETORNAR'; }

"funcion"       { return 'PR_FUNCION'; }
"parametros"    { return 'PR_PARAMETROS'; }
"procedimiento" { return 'PR_PROCEDIMIENTO'; }
"ejecutar"      { return 'PR_EJECUTAR'; }
"objeto"        { return 'PR_OBJETO'; }
"metodo"        { return 'PR_METODO'; }
"imprimir"      { return 'PR_IMPRIMIR'; }
"nl"            { return 'PR_NL'; }
"minuscula"     { return 'PR_MINUSCULA'; }
"mayuscula"     { return 'PR_MAYUSCULA'; }
"longitud"      { return 'PR_LONGITUD'; }
"truncar"       { return 'PR_TRUNCAR'; }
"redondear"     { return 'PR_REDONDEAR'; }
"Tipo"          { return 'PR_TIPO'; }
<<EOF>>         { return 'EOF'; }
.               { return yytext; }

/lex

%{

%}

%right 'TK_MENOS'
%nonassoc 'TK_POTENCIA'
%left 'TK_MULTIPLICACION' 'TK_DIVISION' 'TK_MODULO'
%left 'TK_SUMA' 'TK_MENOS'
%left 'TK_IGUAL' 'TK_DIFERENTE' 'TK_MENOR' 'TK_MENORIGUAL' 'TK_MAYOR' 'TK_MAYORIGUAL'
%right 'TK_NOT'
%left 'TK_AND'
%left 'TK_OR'

%start INICIO
%%

INICIO :
    INSTRUCCIONES EOF   { return $1; }  |
    EOF                 { return []; }  ;

INSTRUCCIONES : 
    INSTRUCCIONES INSTRUCCION   { $$ = $1; $$.push($2); }   |
    INSTRUCCION                 { $$ = [$1]; }              ;

INSTRUCCION :
    DECLARACION         { $$ = $1; }   |
    ASIGNACION          { $$ = $1; }   |
    ESCRITURA           { $$ = $1; }   |
    CONDICIONAL         { $$ = $1; }   |
    SEGUN               { $$ = $1; }   |
    CICLO               { $$ = $1; }   |
    FUNCION             { $$ = $1; }   |
    PROCEDIMIENTO       { $$ = $1; }   |
    EJECUTAR            { $$ = $1; }   |
    OBJETO              { $$ = $1; }   |
    METODO              { $$ = $1; }   |
    IMPRIMIR            { $$ = $1; }   |
    MINUSCULA           { $$ = $1; }   |
    MAYUSCULA           { $$ = $1; }   |
    LONGITUD            { $$ = $1; }   |
    TRUNCAR             { $$ = $1; }   |
    REDONDEAR           { $$ = $1; }   |
    TIPO                { $$ = $1; }   ;

DECLARACION :
    PR_INGRESAR TK_IDENTIFICADOR PR_COMO TIPO PR_CON PR_VALOR EXPRESION ;



EXPRESION :
    ARITMETICAS     { $$ = $1; }   |
    RELACIONALES    { $$ = $1; }   |
    LOGICOS         { $$ = $1; }   |
    AGRUPACIONES    { $$ = $1; }   |
    TK_ENTERO           |
    TK_DECIMAL          |
    TK_BOOLEANO         |
    TK_CARACTER         |
    TK_CADENA           |
    TK_IDENTIFICADOR    ;

ARITMETICAS :
    EXPRESION TK_SUMA EXPRESION |
    EXPRESION TK_MENOS EXPRESION |
    EXPRESION TK_MULTIPLICACION EXPRESION |
    EXPRESION TK_DIVISION EXPRESION |
    EXPRESION TK_POTENCIA EXPRESION |
    EXPRESION TK_MODULO EXPRESION ;

RELACIONALES :
    EXPRESION TK_IGUAL EXPRESION |
    EXPRESION TK_DIFERENTE EXPRESION |
    EXPRESION TK_MENOR EXPRESION |
    EXPRESION TK_MENORIGUAL EXPRESION |
    EXPRESION TK_MAYOR EXPRESION |
    EXPRESION TK_MAYORIGUAL EXPRESION ;

LOGICOS :
    EXPRESION TK_OR EXPRESION |
    EXPRESION TK_AND EXPRESION |
    TK_NOT EXPRESION ;

AGRUPACIONES :
    TK_PARIZQ EXPRESION TK_PARDER ;





