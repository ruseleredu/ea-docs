// Made by scripts/get-ngspice.mjs from https://github.com/AdrianoRuseler/moodle-filter_ngspice (GPL 3 or later). Do not edit.
(() => {
const base = new URL(".", document.currentScript.src).href;
const STRINGS = {"en":{"acamplitude":"AC amplitude","amplitude":"Amplitude","analysis":"Analysis","axisfrequency":"frequency","axistime":"time","badmodel":"The model values of % must look like IS=1e-14 N=1.","badname":"The name \"%\" cannot be used, or is used twice.","badplot":"This plot command cannot be read: \"%\". Example: plot v(in)-v(out) i(v1)","badvalue":"% needs a value, for example 1k, 10u or 100n.","block":"Block","blockaswitch":"analog switch","blockcapacitoric":"capacitor with a starting voltage","blockclimit":"limiter with controlled limits","blockcmeter":"capacitance meter","blockcore":"magnetic core","blockcpline":"coupled lines","blockcpmlin":"coupled microstrip lines","blockd_and":"AND gate","blockd_buffer":"buffer","blockd_dff":"D flip-flop","blockd_dlatch":"D latch","blockd_dt":"differentiator","blockd_fdiv":"frequency divider","blockd_genlut":"truth table, two outputs","blockd_inverter":"inverter","blockd_jkff":"JK flip-flop","blockd_lut":"truth table, one output","blockd_nand":"NAND gate","blockd_nor":"NOR gate","blockd_open_c":"open collector","blockd_open_e":"open emitter","blockd_or":"OR gate","blockd_osc":"digital oscillator controlled by a voltage","blockd_pulldown":"pull-down resistor","blockd_pullup":"pull-up resistor","blockd_pwm":"pulse width controlled by a voltage","blockd_ram":"memory of 4 bits","blockd_srff":"SR flip-flop","blockd_srlatch":"SR latch","blockd_tff":"T flip-flop","blockd_to_real":"digital to real number","blockd_tristate":"tristate buffer","blockd_xnor":"XNOR gate","blockd_xor":"XOR gate","blockdelay":"delay","blockdivide":"quotient of two signals","blockgain":"gain","blockhyst":"step with hysteresis","blockilimit":"limiter of voltage and current","blockinductoric":"inductor with a starting current","blockint":"integrator","blocklcouple":"winding on a core","blocklimit":"limiter","blocklmeter":"inductance meter","blockmemristor":"memristor","blockmlin":"microstrip line","blockmsopen":"open end of a microstrip","blockmult":"product of two signals","blockmulti_input_pwl":"smallest input, then a curve","blockoneshot":"monostable","blockota":"transconductance amplifier","blockpotentiometer":"potentiometer","blockpswitch":"smooth switch","blockpwl":"curve from points","blockreal_delay":"clocked delay for real numbers","blockreal_gain":"gain for real numbers","blockreal_to_v":"real number to voltage","blocks_xfer":"transfer function in s","blocksanalog":"Analog","blocksdevices":"Devices","blocksdigital":"Digital","blockseegen":"current pulse of a particle","blocksidiode":"ideal diode","blocksine":"sine oscillator controlled by a voltage","blockslew":"limited slew rate","blockslines":"High-frequency lines","blocksquare":"square wave oscillator controlled by a voltage","blocksummer":"sum of two signals","blocktline":"transmission line","blocktriangle":"triangle oscillator controlled by a voltage","blockxfer":"transfer function from a table","blockzener":"Zener diode","board":"Circuit drawing board","chip":"Model","commandanalysis":"Extra SPICE lines: choose the analysis in the fields above instead of writing \"%\".","commanddot":"Extra SPICE lines: only plot and commands that begin with a dot can be used here, not \"%\".","commandforbidden":"Extra SPICE lines: \"%\" cannot be used.","commands":"Extra SPICE lines (.meas, plot, .ic, .temp, .options...)","commandsungraded":"Only for the simulation here. These lines are not used for the grade.","copied":"Copied","copy":"Copy","copyfailed":"Could not copy","copynetlist":"Copy SPICE netlist","copypagecode":"Copy code for a Moodle page","current":"Current","cut":"Cut","defaultvalue":"Default","delete":"Delete","details":"Details","downloadcircuit":"Download circuit (SVG)","downloadcsv":"Download CSV","downloadfailed":"The file could not be made. Reload the page and try again.","downloadlog":"Download log","downloadsvg":"Download SVG","downloadvega":"Download Vega-Lite","edit":"Edit","example":"Example","exitfullscreen":"Exit full screen","fewerparts":"Fewer parts","filtername":"ngspice circuits","formula":"Formula, such as V=2*v(in) or I=v(a)/1k","frequency":"Frequency (Hz)","from":"From","fromfrequency":"From (Hz)","fullscreen":"Full screen","gain":"Current gain (BF)","gainratio":"Gain","gate":"Gate","givenpart":"% is part of the task: you can move it, but not change or delete it.","gridhint":"To copy to a spreadsheet, drag over cells or click a heading, then press Ctrl+C. The arrows in a heading sort the table.","help":"Help","hidelog":"Hide log","hidepoints":"Hide data points","high":"High level","hint":"Drag from a pin to draw a wire. Select a part to change it; to select several, drag over them or use Shift+click. Keys: R rotate, M mirror, Delete, W wire, Esc, Ctrl+C copy, Ctrl+X cut, Ctrl+V paste, Ctrl+A select all, Ctrl+Z undo. Ctrl+mouse wheel zooms.","hintempty":"Pick a part above, then click the board to place it. Drag from pin to pin to wire. Every circuit needs a ground.","hintplace":"Click the board to place the part. Esc cancels.","hintsim":"Click a part to change its values, then run the simulation. The circuit itself cannot be changed. Ctrl+mouse wheel zooms.","hintwire":"Release or click on a pin or wire to connect. Click an empty spot for a corner. Esc cancels.","imaginarypart":"Imaginary part","inputnoise":"Noise referred to the input","inputresistance":"Input resistance","kindac":"AC (for a frequency sweep)","kindacsweep":"Frequency sweep (AC)","kindcustom":"SPICE text","kinddc":"Constant (DC)","kinddcsweep":"DC sweep","kindop":"Operating point (DC)","kindpulse":"Square wave","kindsine":"Sine","kindtran":"Over time (transient)","level":"DC level","low":"Low level","measurements":"Measurements","mirror":"Mirror","model":"Model values","modelexample":"Example: %","modelparameters":"Model parameters","modeltype":"Model","moreparts":"More parts","moveview":"Move view","netlist":"SPICE netlist","noacsource":"A frequency sweep needs a source of the shape \"AC\". Select your source and change its shape.","nodata":"The simulation gave no result. Check the netlist and its analysis line (.op, .dc, .ac or .tran).","nodename":"Node name","nodistortion":"There is no distortion to show. The input source needs DISTOF1 and an amplitude, and the circuit a part such as a diode or a transistor.","noground":"The circuit has no ground. Add the ground symbol and connect it.","noparts":"The board is empty. Pick a part above and place it.","nopoles":"This circuit has no poles or zeros that ngspice can find.","nosweepsource":"The DC sweep needs a source in the circuit. Choose one in the analysis settings.","nothingtopaste":"There is no circuit to paste. Select parts and copy them first.","offset":"Offset","ontime":"Time high (s)","opampcustom":"Custom (own values)","opampsupply":"V+ and V− need a supply, for example +15 V and −15 V.","openpin":"% has a pin that is not connected.","optionalpins":"These pins can stay open: %","outputnoise":"Noise at the output","outputresistance":"Output resistance","parameter":"Parameter","parametersearch":"Find a parameter","parametersenglish":"Texts without a translation are in English, as in ngspice.","parametersfailed":"The table could not be loaded. Reload the page and try again.","partam":"Ammeter","partb":"Source with a formula","partc":"Capacitor","partcpl":"Two coupled lines (CPL)","partcsw":"Current-controlled switch","partd":"Diode","parte":"Voltage source controlled by a voltage","partf":"Current source controlled by a current","partg":"Current source controlled by a voltage","partgnd":"Ground","parth":"Voltage source controlled by a current","parti":"Current source","partic":"Digital chip (74HC, 74LS)","partk":"Transformer (coupled inductors)","partl":"Inductor","partlabel":"Node name","partled":"LED","partltra":"Transmission line with losses (LTRA)","partname":"Name","partnjf":"N-channel JFET","partnmf":"N-channel MESFET","partnmos":"NMOS transistor","partnmos4":"NMOS transistor with substrate","partnpn":"NPN transistor","partnvdmos":"N-channel power MOSFET (VDMOS)","partopamp":"Op-amp","partpjf":"P-channel JFET","partpmf":"P-channel MESFET","partpmos":"PMOS transistor","partpmos4":"PMOS transistor with substrate","partpnp":"PNP transistor","partpvdmos":"P-channel power MOSFET (VDMOS)","partpwm":"PWM controller","partr":"Resistor","parts":"Parts","partsw":"Voltage-controlled switch","partt":"Transmission line, lossless","parttimer":"555 timer","parttxl":"Transmission line with losses (TXL)","parturc":"Distributed RC line (URC)","partv":"Voltage source","partxs":"XSPICE block","partzener":"Zener diode","paste":"Paste","pasteskipped":"% parts were not pasted, because this task does not allow them.","period":"Period (s)","pins":"Pins","plotfailed":"Not plotted: %. Check the names of the nodes and sources.","pluginname":"ngspice circuits","privacy:metadata":"The ngspice filter stores no personal data on the server. Circuits run in the browser, and a copy of a student's own drawing is kept in that browser.","realfast":"Fast diodes","realpart":"Real part","realrectifier":"Rectifier diodes","realschottky":"Schottky diodes","realswitching":"Switching diodes","realtransistors":"Real transistors","realtvs":"Surge protection (TVS)","redo":"Redo","reset":"Reset","rotate":"Rotate","run":"Run simulation","running":"Running...","secondharmonic":"Second harmonic","select":"Select","selectedcount":"% items selected","sensitivity":"Sensitivity","shape":"Shape","showlog":"Show log","showpoints":"Show data points","signal":"Signal","source":"Source","sparameters":"S-parameters","spicetext":"SPICE text","startempty":"Start with empty capacitors","step":"Step","stoptime":"Stop time (s)","supply":"Output limit (V)","thirdharmonic":"Third harmonic","timeout":"The simulation took too long and was stopped.","to":"To","tofrequency":"To (Hz)","totalnoise":"Total noise (RMS)","transconductance":"Transconductance (S)","transresistance":"Transresistance (Ω)","undo":"Undo","unit":"Unit","value":"Value","voltage":"Voltage","wire":"Wire","zenervoltage":"Zener voltage (V)","zoom":"Zoom","zoomfit":"Fit circuit","zoomin":"Zoom in","zoomout":"Zoom out","zoomwhole":"Show the whole board","decsep":".","listsep":","},"pt":{"acamplitude":"Amplitude CA","amplitude":"Amplitude","analysis":"Análise","axisfrequency":"frequência","axistime":"tempo","badmodel":"Os valores do modelo de % devem ter a forma IS=1e-14 N=1.","badname":"O nome \"%\" não pode ser usado ou está repetido.","badplot":"Não foi possível ler este comando de gráfico: \"%\". Exemplo: plot v(in)-v(out) i(v1)","badvalue":"% precisa de um valor, por exemplo 1k, 10u ou 100n.","block":"Bloco","blockaswitch":"chave analógica","blockcapacitoric":"capacitor com tensão inicial","blockclimit":"limitador com limites controlados","blockcmeter":"medidor de capacitância","blockcore":"núcleo magnético","blockcpline":"linhas acopladas","blockcpmlin":"linhas de microfita acopladas","blockd_and":"porta E (AND)","blockd_buffer":"buffer","blockd_dff":"flip-flop D","blockd_dlatch":"latch D","blockd_dt":"diferenciador","blockd_fdiv":"divisor de frequência","blockd_genlut":"tabela-verdade, duas saídas","blockd_inverter":"inversor","blockd_jkff":"flip-flop JK","blockd_lut":"tabela-verdade, uma saída","blockd_nand":"porta NÃO-E (NAND)","blockd_nor":"porta NÃO-OU (NOR)","blockd_open_c":"coletor aberto","blockd_open_e":"emissor aberto","blockd_or":"porta OU (OR)","blockd_osc":"oscilador digital controlado por tensão","blockd_pulldown":"resistor de pull-down","blockd_pullup":"resistor de pull-up","blockd_pwm":"largura de pulso controlada por tensão","blockd_ram":"memória de 4 bits","blockd_srff":"flip-flop SR","blockd_srlatch":"latch SR","blockd_tff":"flip-flop T","blockd_to_real":"digital para número real","blockd_tristate":"buffer tristate","blockd_xnor":"porta NÃO-OU exclusivo (XNOR)","blockd_xor":"porta OU exclusivo (XOR)","blockdelay":"atraso","blockdivide":"quociente de dois sinais","blockgain":"ganho","blockhyst":"degrau com histerese","blockilimit":"limitador de tensão e corrente","blockinductoric":"indutor com corrente inicial","blockint":"integrador","blocklcouple":"enrolamento em um núcleo","blocklimit":"limitador","blocklmeter":"medidor de indutância","blockmemristor":"memristor","blockmlin":"linha de microfita","blockmsopen":"extremidade aberta de microfita","blockmult":"produto de dois sinais","blockmulti_input_pwl":"menor entrada, depois uma curva","blockoneshot":"monoestável","blockota":"amplificador de transcondutância","blockpotentiometer":"potenciômetro","blockpswitch":"chave suave","blockpwl":"curva por pontos","blockreal_delay":"atraso com clock para números reais","blockreal_gain":"ganho para números reais","blockreal_to_v":"número real para tensão","blocks_xfer":"função de transferência em s","blocksanalog":"Analógicos","blocksdevices":"Dispositivos","blocksdigital":"Digitais","blockseegen":"pulso de corrente de uma partícula","blocksidiode":"diodo ideal","blocksine":"oscilador senoidal controlado por tensão","blockslew":"taxa de variação limitada","blockslines":"Linhas de alta frequência","blocksquare":"oscilador de onda quadrada controlado por tensão","blocksummer":"soma de dois sinais","blocktline":"linha de transmissão","blocktriangle":"oscilador triangular controlado por tensão","blockxfer":"função de transferência por tabela","blockzener":"diodo Zener","board":"Área de desenho do circuito","chip":"Modelo","commandanalysis":"Linhas SPICE extras: escolha a análise nos campos acima em vez de escrever \"%\".","commanddot":"Linhas SPICE extras: aqui só podem ser usados plot e comandos que começam com ponto, e não \"%\".","commandforbidden":"Linhas SPICE extras: \"%\" não pode ser usado.","commands":"Linhas SPICE extras (.meas, plot, .ic, .temp, .options...)","commandsungraded":"Apenas para a simulação aqui. Estas linhas não são usadas na nota.","copied":"Copiado","copy":"Copiar","copyfailed":"Não foi possível copiar","copynetlist":"Copiar netlist SPICE","copypagecode":"Copiar código para uma página do Moodle","current":"Corrente","cut":"Recortar","defaultvalue":"Padrão","delete":"Excluir","details":"Detalhes","downloadcircuit":"Baixar circuito (SVG)","downloadcsv":"Baixar CSV","downloadfailed":"Não foi possível criar o arquivo. Recarregue a página e tente de novo.","downloadlog":"Baixar o log","downloadsvg":"Baixar SVG","downloadvega":"Baixar Vega-Lite","edit":"Editar","example":"Exemplo","exitfullscreen":"Sair da tela cheia","fewerparts":"Menos componentes","filtername":"Circuitos ngspice","formula":"Fórmula, como V=2*v(in) ou I=v(a)/1k","frequency":"Frequência (Hz)","from":"De","fromfrequency":"De (Hz)","fullscreen":"Tela cheia","gain":"Ganho de corrente (BF)","gainratio":"Ganho","gate":"Porta","givenpart":"% faz parte da tarefa: você pode mover, mas não alterar nem excluir.","gridhint":"Para copiar para uma planilha, arraste sobre as células ou clique em um título e pressione Ctrl+C. As setas no título ordenam a tabela.","help":"Ajuda","hidelog":"Ocultar o log","hidepoints":"Ocultar os pontos de dados","high":"Nível alto","hint":"Arraste a partir de um terminal para desenhar um fio. Selecione um componente para alterá-lo; para selecionar vários, arraste sobre eles ou use Shift+clique. Teclas: R girar, M espelhar, Delete excluir, W fio, Esc cancelar, Ctrl+C copiar, Ctrl+X recortar, Ctrl+V colar, Ctrl+A selecionar tudo, Ctrl+Z desfazer. Ctrl+roda do mouse altera o zoom.","hintempty":"Escolha um componente acima e clique na área de desenho para posicioná-lo. Arraste de um terminal a outro para ligar com um fio. Todo circuito precisa de um terra.","hintplace":"Clique na área de desenho para posicionar o componente. Esc cancela.","hintsim":"Clique em um componente para alterar seus valores e execute a simulação. O circuito em si não pode ser alterado. Ctrl+roda do mouse altera o zoom.","hintwire":"Solte ou clique em um terminal ou fio para conectar. Clique em um ponto vazio para fazer um canto. Esc cancela.","imaginarypart":"Parte imaginária","inputnoise":"Ruído referido à entrada","inputresistance":"Resistência de entrada","kindac":"CA (para varredura de frequência)","kindacsweep":"Varredura de frequência (CA)","kindcustom":"Texto SPICE","kinddc":"Constante (CC)","kinddcsweep":"Varredura CC","kindop":"Ponto de operação (CC)","kindpulse":"Onda quadrada","kindsine":"Senoidal","kindtran":"No tempo (transitório)","level":"Nível CC","low":"Nível baixo","measurements":"Medições","mirror":"Espelhar","model":"Valores do modelo","modelexample":"Exemplo: %","modelparameters":"Parâmetros do modelo","modeltype":"Modelo","moreparts":"Mais componentes","moveview":"Mover vista","netlist":"Netlist SPICE","noacsource":"A varredura de frequência precisa de uma fonte com a forma \"CA\". Selecione a fonte e mude a forma.","nodata":"A simulação não gerou resultado. Confira a netlist e a linha de análise (.op, .dc, .ac ou .tran).","nodename":"Nome do nó","nodistortion":"Não há distorção para mostrar. A fonte de entrada precisa de DISTOF1 com uma amplitude, e o circuito, de um componente como um diodo ou transistor.","noground":"O circuito não tem terra. Adicione o símbolo de terra e conecte-o.","noparts":"A área de desenho está vazia. Escolha um componente acima e posicione-o.","nopoles":"O ngspice não encontrou polos nem zeros neste circuito.","nosweepsource":"A varredura CC precisa de uma fonte do circuito. Escolha uma nas configurações da análise.","nothingtopaste":"Não há circuito para colar. Selecione componentes e copie-os primeiro.","offset":"Deslocamento (offset)","ontime":"Tempo em nível alto (s)","opampcustom":"Personalizado (valores próprios)","opampsupply":"V+ e V− precisam de alimentação, por exemplo +15 V e −15 V.","openpin":"% tem um terminal não conectado.","optionalpins":"Estes pinos podem ficar abertos: %","outputnoise":"Ruído na saída","outputresistance":"Resistência de saída","parameter":"Parâmetro","parametersearch":"Procurar um parâmetro","parametersenglish":"Os textos sem tradução estão em inglês, como no ngspice.","parametersfailed":"Não foi possível carregar a tabela. Recarregue a página e tente de novo.","partam":"Amperímetro","partb":"Fonte com fórmula","partc":"Capacitor","partcpl":"Duas linhas acopladas (CPL)","partcsw":"Chave controlada por corrente","partd":"Diodo","parte":"Fonte de tensão controlada por tensão","partf":"Fonte de corrente controlada por corrente","partg":"Fonte de corrente controlada por tensão","partgnd":"Terra","parth":"Fonte de tensão controlada por corrente","parti":"Fonte de corrente","partic":"Chip digital (74HC, 74LS)","partk":"Transformador (indutores acoplados)","partl":"Indutor","partlabel":"Nome do nó","partled":"LED","partltra":"Linha de transmissão com perdas (LTRA)","partname":"Nome","partnjf":"JFET canal N","partnmf":"MESFET canal N","partnmos":"Transistor NMOS","partnmos4":"Transistor NMOS com substrato","partnpn":"Transistor NPN","partnvdmos":"MOSFET de potência canal N (VDMOS)","partopamp":"Amplificador operacional","partpjf":"JFET canal P","partpmf":"MESFET canal P","partpmos":"Transistor PMOS","partpmos4":"Transistor PMOS com substrato","partpnp":"Transistor PNP","partpvdmos":"MOSFET de potência canal P (VDMOS)","partpwm":"Controlador PWM","partr":"Resistor","parts":"Componentes","partsw":"Chave controlada por tensão","partt":"Linha de transmissão sem perdas","parttimer":"Temporizador 555","parttxl":"Linha de transmissão com perdas (TXL)","parturc":"Linha RC distribuída (URC)","partv":"Fonte de tensão","partxs":"Bloco XSPICE","partzener":"Diodo Zener","paste":"Colar","pasteskipped":"% componentes não foram colados, porque esta tarefa não os permite.","period":"Período (s)","pins":"Pinos","plotfailed":"Gráfico não gerado: %. Confira os nomes dos nós e das fontes.","pluginname":"Circuitos ngspice","privacy:metadata":"O filtro ngspice não armazena dados pessoais no servidor. Os circuitos são simulados no navegador, e uma cópia do desenho do estudante fica guardada nesse navegador.","realfast":"Diodos rápidos","realpart":"Parte real","realrectifier":"Diodos retificadores","realschottky":"Diodos Schottky","realswitching":"Diodos de sinal","realtransistors":"Transistores reais","realtvs":"Proteção contra surtos (TVS)","redo":"Refazer","reset":"Restaurar","rotate":"Girar","run":"Executar simulação","running":"Simulando...","secondharmonic":"Segundo harmônico","select":"Selecionar","selectedcount":"% itens selecionados","sensitivity":"Sensibilidade","shape":"Forma","showlog":"Mostrar o log","showpoints":"Mostrar os pontos de dados","signal":"Sinal","source":"Fonte","sparameters":"Parâmetros S","spicetext":"Texto SPICE","startempty":"Iniciar com capacitores descarregados","step":"Passo","stoptime":"Tempo final (s)","supply":"Limite da saída (V)","thirdharmonic":"Terceiro harmônico","timeout":"A simulação demorou demais e foi interrompida.","to":"Até","tofrequency":"Até (Hz)","totalnoise":"Ruído total (RMS)","transconductance":"Transcondutância (S)","transresistance":"Transresistência (Ω)","undo":"Desfazer","unit":"Unidade","value":"Valor","voltage":"Tensão","wire":"Fio","zenervoltage":"Tensão Zener (V)","zoom":"Zoom","zoomfit":"Ajustar ao circuito","zoomin":"Ampliar","zoomout":"Reduzir","zoomwhole":"Mostrar a área de desenho inteira","decsep":",","listsep":";"}};
const made = {};
const waiting = {};
const defineAs = (name) => (needs, make) => { waiting[name] = {needs, make}; };
const load = (name) => {
    if (!(name in made)) {
        const {needs, make} = waiting[name];
        made[name] = make(...needs.map(load));
    }
    return made[name];
};
// Chart.js and Tabulator put themselves in window when there is no module loader.
const script = (src, name) => new Promise((resolve, reject) => {
    const node = document.createElement("script");
    node.src = src;
    node.onload = () => resolve(window[name]);
    node.onerror = () => reject(new Error("Could not load " + src));
    document.head.append(node);
});
const require = ([name], resolve, reject) =>
    (name === "core/chartjs" ? script(base + "chart.umd.js", "Chart") : script(name, "Tabulator")).then(resolve, reject);
// Vega and Vega-Lite: vega.js asks for them with settings. One after the other, because the second needs the first.
require.config = ({baseUrl, paths, urlArgs}) => async(names, resolve, reject) => {
    try {
        const loaded = [];
        for (const name of names) {
            const src = baseUrl.replace(/\/$/, "") + "/" + paths[name] + ".js?" + urlArgs;
            // In window vega-lite is vegaLite.
            loaded.push(await script(src, name.replace(/-(\w)/g, (all, letter) => letter.toUpperCase())));
        }
        resolve(...loaded);
    } catch (error) {
        reject(error);
    }
};
made["core/str"] = {get_strings: async(list) => {
    const texts = STRINGS[document.documentElement.lang.slice(0, 2)] || STRINGS.en;
    return list.map(({key}) => texts[key] ?? STRINGS.en[key] ?? key);
}};
(function(define) {
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Draws the results of a simulation with the Chart.js of Moodle.
 *
 * @module     filter_ngspice/chart
 * @copyright  2026 Adriano Ruseler
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define(['filter_ngspice/numbers', 'filter_ngspice/csv', 'filter_ngspice/vega'], function(Numbers, Csv, Vega) {
    const {prefix, round, withUnit, full} = Numbers;
    const HEIGHT = 290;
    const GRID = '#e2e5e9';
    const INK = '#444';

    // The charts in each place, so that a new run can end them.
    const drawn = new WeakMap();

    // Chart.js is large, so it is loaded for the first plot and not with the page.
    let loading = null;
    const load = () => {
        loading = loading || new Promise((resolve, reject) => {
            require(['core/chartjs'], resolve, reject);
        }).catch((error) => {
            loading = null;
            throw error;
        });
        return loading;
    };

    // Empties a place and ends its charts.
    const clear = (out) => {
        (drawn.get(out) || []).forEach((chart) => chart.destroy());
        drawn.delete(out);
        out.replaceChildren();
    };

    const range = (values) => {
        let [lo, hi] = [Infinity, -Infinity];
        values.forEach((v) => {
            if (isFinite(v)) {
                lo = Math.min(lo, v);
                hi = Math.max(hi, v);
            }
        });
        if (lo > hi) {
            return [-1, 1];
        }
        const spread = Math.abs(hi) * 0.1 || 1;
        return hi - lo > Math.abs(hi) * 1e-9 ? [lo, hi] : [lo - spread, hi + spread];
    };

    // Values without a unit get a factor only when they are very small or large. dB and degrees never get a prefix.
    const scaleOf = (size, unit) => {
        if (unit === 'dB' || unit === '\u00b0') {
            return [1, ''];
        }
        return unit || size < 1e-2 || size >= 1e5 ? prefix(size) : [1, ''];
    };

    // Without a unit a prefix alone would be a riddle: 0.001 is shown as a factor.
    const named = (name, p, unit) => {
        if (unit) {
            return `${name} (${p[1]}${unit})`;
        }
        return p[0] === 1 ? name : `${name} (\u00d7${p[0].toExponential(0)})`;
    };

    // A white ground, also for a saved picture, and the name of each curve of a family at its end.
    const extras = {
        id: 'filterNgspice',
        beforeDraw: (chart) => {
            chart.ctx.save();
            chart.ctx.fillStyle = '#fff';
            chart.ctx.fillRect(0, 0, chart.width, chart.height);
            chart.ctx.restore();
        },
        afterDatasetsDraw: (chart) => {
            const {ctx, chartArea} = chart;
            const used = [];
            ctx.save();
            ctx.font = '12px sans-serif';
            ctx.textBaseline = 'middle';
            chart.data.datasets.forEach((set, i) => {
                const y = set.ending ? chart.scales.y.getPixelForValue(set.data[set.data.length - 1].y) : NaN;
                if (chart.isDatasetVisible(i) && y >= chartArea.top - 1 && y <= chartArea.bottom + 1 &&
                        !used.some((other) => Math.abs(other - y) < 12)) {
                    used.push(y);
                    ctx.fillStyle = set.borderColor;
                    ctx.fillText(set.ending, chartArea.right + 6, y);
                }
            });
            ctx.restore();
        },
    };

    // A sweep to 5 V can end at 4.9999999999, which would lose the last number of the axis.
    const tidy = (v) => Number(v.toPrecision(9));

    const inside = (v, limit) => !limit || v >= limit[0] && v <= limit[1];

    // The scales and names for the curves that can be seen.
    const settings = (title, unit, x, curves) => {
        const flat = (key) => [].concat(...curves.map((c) => Array.from(c[key])));
        const [x0, x1] = (x.limit || range(flat('xs'))).map(tidy);
        const seen = [].concat(...curves.map((c) => Array.from(c.values).filter((v, i) => inside(c.xs[i], x.limit))));
        const [y0, y1] = x.ylimit || range(seen);
        const pad = x.ylimit ? 0 : (y1 - y0) * 0.05;
        const yp = scaleOf(Math.max(Math.abs(y0), Math.abs(y1)), unit);
        const xp = x.log ? [1, ''] : scaleOf(Math.max(Math.abs(x0), Math.abs(x1)), x.unit);
        // On a logarithmic axis only 1, 10, 100... are named, or 1, 2, 5 when there are few of these.
        const names = Math.log10(x1 / x0) >= 2 ? [1] : [1, 2, 5];
        const logName = (v) => {
            const digit = v / Math.pow(10, Math.floor(Math.log10(v) + 1e-9));
            return names.some((n) => Math.abs(digit - n) < 1e-6) ? withUnit(v, '') : '';
        };
        return {
            heading: named(title, yp, unit),
            x: {min: x0, max: x1, factor: xp[0], log: x.log, name: named(x.name, xp, x.unit),
                tick: x.log ? logName : (v) => round(v / xp[0])},
            y: {min: y0 - pad, max: y1 + pad, factor: yp[0], tick: (v) => round(v / yp[0])},
        };
    };

    const axis = (type, {min, max, name, tick}) => ({
        type,
        min,
        max,
        title: {display: Boolean(name), text: name || '', color: INK},
        ticks: {color: INK, includeBounds: false, maxRotation: 0, autoSkip: type !== 'logarithmic', callback: tick},
        grid: {color: (c) => (type === 'linear' && c.tick && Math.abs(c.tick.value) < (max - min) * 1e-9 ? '#8a9099' : GRID)},
    });

    const toDataset = (signal, curve) => ({
        label: curve.label ? `${signal.name}, ${curve.label}` : signal.name,
        ending: curve.label,
        signal: signal.key || signal.name,
        data: Array.from(curve.values).map((y, i) => ({x: curve.xs[i], y: isFinite(y) ? y : null})),
        borderColor: signal.colour,
        backgroundColor: signal.colour,
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 4,
        tension: 0,
        showLine: true,
    });

    // The buttons that save a plot. read() gives what Vega.spec needs: only the signals that can be seen.
    const saveButtons = (title, read, {folder, texts}) => {
        const place = document.createElement('div');
        place.className = 'mt-1';
        place.setAttribute('role', 'group');
        place.setAttribute('aria-label', title);
        const problem = document.createElement('p');
        problem.className = 'alert alert-danger mt-1 mb-0';
        problem.hidden = true;
        const add = (text, save) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'btn btn-secondary btn-sm me-2 mr-2';
            button.textContent = text;
            button.addEventListener('click', async() => {
                button.disabled = true;
                problem.hidden = true;
                try {
                    await save(Vega.spec(read(), texts.decsep), Vega.fileName(title));
                } catch (error) {
                    problem.textContent = texts.downloadfailed;
                    problem.hidden = false;
                    window.console.error(error);
                }
                button.disabled = false;
            });
            place.append(button);
            return button;
        };
        const buttons = [
            add(texts.downloadsvg, async(spec, name) =>
                Csv.download(await Vega.svg(await Vega.load(folder), spec), `${name}.svg`, 'image/svg+xml')),
            add(texts.downloadvega, (spec, name) => Csv.download(Vega.write(spec), `${name}.vl.json`, 'application/json')),
        ];
        place.append(problem);
        return {place, enable: (on) => buttons.forEach((b) => {
            b.disabled = !on;
        })};
    };

    /**
     * Adds a plot with a check box for each signal.
     *
     * @param {Function} ChartJs What load() gave
     * @param {Element} out The place for the plot
     * @param {Object} plot What to draw
     * @param {String} plot.title The name of the plot
     * @param {String} plot.unit The unit of the values
     * @param {Object} plot.x The axis: {name, unit, log, limit, ylimit}
     * @param {Boolean} plot.across True when the axis is a signal and not the sweep
     * @param {Array} plot.signals [{name, key, colour, curves: [{xs, values, label}]}]
     * @param {Set} hidden The signals that are not shown. It is kept for the next run
     * @param {Object} saving What the buttons need: {folder, texts}, where folder is the address of vendor
     */
    const draw = (ChartJs, out, {title, unit, x, across, signals}, hidden, saving) => {
        const keyOf = (signal) => signal.key || signal.name;
        const place = document.createElement('div');
        place.style.cssText = `position:relative;height:${HEIGHT}px;max-width:760px;background:#fff`;
        const canvas = document.createElement('canvas');
        canvas.setAttribute('role', 'img');
        place.append(canvas);
        const legend = document.createElement('div');
        legend.className = 'small';
        const figure = document.createElement('div');
        figure.className = 'mb-3';
        figure.append(place, legend);
        out.append(figure);

        const shown = () => signals.filter((s) => !hidden.has(keyOf(s)));
        const seen = () => {
            const visible = shown();
            return settings(title, unit, x, [].concat(...visible.map((s) => s.curves)));
        };
        const datasets = [].concat(...signals.map((s) => s.curves.map((c) => toDataset(s, c))));
        const options = () => {
            const now = seen();
            canvas.setAttribute('aria-label', now.heading);
            return {
                animation: false,
                responsive: true,
                maintainAspectRatio: false,
                layout: {padding: {right: datasets.some((d) => d.ending) ? 84 : 12}},
                interaction: {mode: across ? 'nearest' : 'index', axis: across ? 'xy' : 'x', intersect: false},
                scales: {x: axis(x.log ? 'logarithmic' : 'linear', now.x), y: axis('linear', now.y)},
                plugins: {
                    legend: {display: false},
                    title: {display: true, text: now.heading, align: 'start', color: '#222', font: {weight: 'normal', size: 13},
                        padding: {top: 6, bottom: 6}},
                    tooltip: {
                        callbacks: {
                            title: (items) => (items.length ? `${x.name}: ${full(items[0].parsed.x, x.unit)}` : ''),
                            label: (item) => ` ${item.dataset.label}: ${full(item.parsed.y, unit)}`,
                        },
                    },
                },
            };
        };
        datasets.forEach((d) => {
            d.hidden = hidden.has(d.signal);
        });
        // The type scatter accepts curves that go back, such as a loop in an X-Y plot.
        const chart = new ChartJs(canvas, {type: 'scatter', data: {datasets}, options: options(), plugins: [extras]});
        drawn.set(out, (drawn.get(out) || []).concat(chart));

        signals.forEach((s) => {
            const label = document.createElement('label');
            label.className = 'me-3 mr-3 mb-0';
            label.style.color = s.colour;
            const box = document.createElement('input');
            box.className = 'me-1 mr-1';
            box.type = 'checkbox';
            box.checked = !hidden.has(keyOf(s));
            box.style.accentColor = s.colour;
            box.addEventListener('change', () => {
                if (box.checked) {
                    hidden.delete(keyOf(s));
                } else {
                    hidden.add(keyOf(s));
                }
                chart.data.datasets.forEach((d, i) => chart.setDatasetVisibility(i, !hidden.has(d.signal)));
                chart.options = options();
                chart.update();
                save.enable(shown().length);
            });
            label.append(box, s.name);
            legend.append(label);
        });
        const save = saveButtons(title, () => Object.assign(seen(), {across, signals: shown()}), saving);
        save.enable(shown().length);
        figure.append(save.place);
    };

    return {load, clear, draw};
});

})(defineAs("filter_ngspice/chart"));
(function(define) {
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Writes data points as a CSV file for a spreadsheet.
 *
 * @module     filter_ngspice/csv
 * @copyright  2026 Adriano Ruseler
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define([], function() {
    // A spreadsheet takes a text such as -i(v1) for a formula, but not (-i(v1)).
    const safe = (text) => (/^[-+=@]/.test(text) ? `(${text})` : text);

    const heading = ({name, unit}) => (!unit || name.endsWith(`(${unit})`) ? safe(name) : `${safe(name)} (${unit})`);

    /**
     * One value, as a spreadsheet of the person's language reads it.
     *
     * @param {Number|String|null} v The value
     * @param {String} decimal The decimal separator
     * @returns {String}
     */
    const cell = (v, decimal) => {
        if (v === null) {
            return '';
        }
        // Twelve digits: all that ngspice knows, without the noise of binary numbers.
        return typeof v === 'number' ? String(Number(v.toPrecision(12))).replace('.', decimal) : safe(v);
    };

    /**
     * The text of the file.
     *
     * @param {Array} columns [{name, unit, values}], where the values are numbers, texts, or null for no value
     * @param {String} decimal The decimal separator of the person's language
     * @param {String} separator The list separator of the person's language
     * @returns {String}
     */
    const write = (columns, decimal, separator) => {
        const between = !separator || separator === decimal ? ';' : separator;
        const quote = (text) => (/["\r\n]/.test(text) || text.includes(between) ? `"${text.replace(/"/g, '""')}"` : text);
        const lines = [columns.map((c) => quote(heading(c))).join(between)];
        columns[0].values.forEach((first, i) => lines.push(columns.map((c) => quote(cell(c.values[i], decimal))).join(between)));
        return lines.join('\r\n') + '\r\n';
    };

    const download = (text, name, type) => {
        const link = document.createElement('a');
        // The mark at the start tells Excel and Notepad that the file is UTF-8. Programs that read JSON stop at it.
        const mark = type && !type.startsWith('text/') ? '' : '\ufeff';
        link.href = URL.createObjectURL(new Blob([mark, text], {type: `${type || 'text/csv'};charset=utf-8`}));
        link.download = name;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    };

    return {cell, write, download};
});

})(defineAs("filter_ngspice/csv"));
(function(define) {
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Shows values in a table with Tabulator. The table can be sorted, scrolls, and lets a person copy cells to a spreadsheet.
 *
 * @module     filter_ngspice/datagrid
 * @copyright  2026 Adriano Ruseler
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define(['filter_ngspice/csv'], function(Csv) {
    // The version of vendor/tabulator. Browsers keep the old files if it does not change.
    const VERSION = '6.7.1';
    const HEIGHT = 420;

    // Tabulator is loaded for the first table and not with the page.
    let loading = null;
    const load = (folder) => {
        const style = () => new Promise((resolve, reject) => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = `${folder}/tabulator_bootstrap5.min.css?v=${VERSION}`;
            link.onload = resolve;
            link.onerror = () => reject(new Error('Tabulator'));
            document.head.append(link);
        });
        const script = () => new Promise((resolve, reject) => {
            require([`${folder}/tabulator.min.js?v=${VERSION}`], resolve, reject);
        });
        loading = loading || Promise.all([script(), style()]).then((loaded) => loaded[0]).catch((error) => {
            loading = null;
            throw error;
        });
        return loading;
    };

    // The tables on the page, so that a new run can end them.
    const tables = new Set();

    // Ends the tables in a place.
    const clear = (out) => tables.forEach((table) => {
        if (out.contains(table.element)) {
            tables.delete(table);
            table.destroy();
        }
    });

    // Tabulator reads a string as HTML. Names come from the netlist, so they are given as text.
    const plain = (text) => document.createTextNode(text);

    const order = (a, b) => {
        if (a === null || b === null) {
            return (a === null ? 0 : 1) - (b === null ? 0 : 1);
        }
        return typeof a === 'string' ? a.localeCompare(b) : a - b;
    };

    /**
     * Adds a table.
     *
     * @param {String} folder The address of vendor/tabulator
     * @param {Element} out The place for the table
     * @param {Array} columns [{name, values, show}], where show(value, row) gives the text of a value
     * @param {Object} texts The texts in the person's language
     * @param {Boolean} small True for a few results, without the text about copying
     * @returns {Promise} Done when the table can be seen
     */
    const draw = async(folder, out, columns, texts, small) => {
        const Tabulator = await load(folder);
        const frame = document.createElement('div');
        frame.className = 'filter-ngspice-table';
        const place = document.createElement('div');
        place.className = 'table-sm';
        // Tabulator starts to edit a cell on Enter, and fails when the cells cannot be edited.
        frame.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.target.closest('.tabulator-tableholder')) {
                e.preventDefault();
                e.stopPropagation();
            }
        }, true);
        frame.append(place);
        out.append(frame);
        const wide = columns.length > 2;
        const table = new Tabulator(place, {
            data: columns[0].values.map((first, row) => Object.assign({row},
                ...columns.map((c, i) => ({[`c${i}`]: c.values[row]})))),
            index: 'row',
            layout: wide ? 'fitDataFill' : 'fitColumns',
            // All results of a small table can be seen without scrolling.
            maxHeight: small ? false : HEIGHT,
            columnDefaults: {resizable: false, sorter: order},
            columns: columns.map((c, i) => ({
                title: c.name,
                field: `c${i}`,
                // The time, the frequency or the swept source stays in view.
                frozen: wide && i === 0,
                titleFormatter: () => plain(c.name),
                formatter: (cell) => plain(c.show(cell.getValue(), cell.getData().row)),
                accessorClipboard: (value) => Csv.cell(value, texts.decsep),
            })),
            // Drag over cells, or press a heading for the whole column, then Ctrl+C. The arrows in the heading sort.
            selectableRange: 1,
            selectableRangeColumns: true,
            headerSortClickElement: 'icon',
            clipboard: 'copy',
            clipboardCopyStyled: false,
            clipboardCopyRowRange: 'range',
            clipboardCopyConfig: {columnHeaders: false, rowHeaders: false},
        });
        tables.add(table);
        await new Promise((resolve) => {
            table.on('tableBuilt', resolve);
        });
        if (small) {
            return;
        }
        const hint = document.createElement('p');
        hint.className = 'small text-muted mt-1 mb-2';
        hint.textContent = texts.gridhint;
        frame.append(hint);
    };

    return {draw, clear};
});

})(defineAs("filter_ngspice/datagrid"));
(function(define) {
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * The parts of the board that come from tables: transistors with several models, switches, controlled sources, lines, and the
 * XSPICE blocks. No page code here: the grading service uses this file too.
 *
 * @module     filter_ngspice/devices
 * @copyright  2026 Adriano Ruseler
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define([], function() {
    // Pins are in SPICE order. Boxes are the area to grab: left, top, right, bottom.
    const FET = [[1, -2], [-2, 0], [1, 2]];
    const OUT = [[1, -2], [1, 2]];
    const CONTROL = [[-2, -1], [-2, 1]];
    const FOUR = [-1.2, -1.5, 1.8, 1.5];
    const LINE = [[-3, -1], [-3, 1], [3, -1], [3, 1]];
    const LINEBOX = [-1.9, -1.5, 1.9, 1.5];
    const DIAMOND = 'M20 -40V-16L34 0L20 16V40M20 16L6 0L20 -16';
    const PLUSMINUS = 'M16 -6H24M20 -10V-2M16 6H24';
    const ARROW = 'M20 9V-9M15 -3L20 -9L25 -3';
    const VOLTAGE = 'M-40 -20H-24M-40 20H-24M-20 -20H-12M-16 -24V-16M-20 20H-12';
    const CURRENT = 'M-40 -20H-14V20H-40';
    const DOWN = 'M-14 6L-18 -3H-10Z';
    const JFET = 'M-40 0H-6M-6 -14V14M-6 -10H20V-40M-6 10H20V40';
    const MESFET = 'M-40 0H-6M-6 -14V14M-6 -14H-11V-10M-6 14H-1V10M-6 -8H20V-40M-6 8H20V40';
    const MOS4 = 'M-40 0H-12M-12 -12V12M-6 -16V16M-6 -12H20V-40M-6 12H20V40M-6 0H40';
    const POWER = 'M-40 0H-12M-12 -12V12M-6 -16V16M-6 -12H20V-40M-6 12H20V40M20 -28H34V28H20';
    const LINES = 'M-60 -20H-36M36 -20H60M-60 20H-36M36 20H60M-36 -26H36V-14H-36ZM-36 14H36V26H-36Z';
    const TYPES = {
        NMOS4: {prefix: 'M', value: 'VTO=1 KP=2m', pins: FET.concat([[2, 0]]), box: [-1.3, -1.4, 1.4, 1.4], path: MOS4,
            fill: 'M-4 0L6 -4V4Z'},
        PMOS4: {prefix: 'M', value: 'VTO=-1 KP=2m', pins: FET.concat([[2, 0]]), box: [-1.3, -1.4, 1.4, 1.4], path: MOS4,
            fill: 'M7 0L-3 -4V4Z'},
        NVDMOS: {prefix: 'M', value: 'VTO=3 KP=5', pins: FET, box: [-1.3, -1.4, 2, 1.4], path: `${POWER}M28 -5H40`,
            fill: 'M34 -5L28 6H40Z'},
        PVDMOS: {prefix: 'M', value: 'VTO=-3 KP=5', pins: FET, box: [-1.3, -1.4, 2, 1.4], path: `${POWER}M28 6H40`,
            fill: 'M34 6L28 -5H40Z'},
        NJF: {prefix: 'J', value: 'VTO=-2 BETA=1m', pins: FET, box: [-1.3, -1.4, 1.4, 1.4], path: JFET, fill: 'M-7 0L-17 -4V4Z'},
        PJF: {prefix: 'J', value: 'VTO=-2 BETA=1m', pins: FET, box: [-1.3, -1.4, 1.4, 1.4], path: JFET, fill: 'M-18 0L-8 -4V4Z'},
        NMF: {prefix: 'Z', value: 'VTO=-2 BETA=2.5m', pins: FET, box: [-1.3, -1.4, 1.4, 1.4], path: MESFET,
            fill: 'M-7 0L-17 -4V4Z'},
        PMF: {prefix: 'Z', value: 'VTO=-2 BETA=2.5m', pins: FET, box: [-1.3, -1.4, 1.4, 1.4], path: MESFET,
            fill: 'M-18 0L-8 -4V4Z'},
        SW: {prefix: 'S', value: '', pins: OUT.concat(CONTROL), box: FOUR, path: `M20 -40V-14M20 40V14M20 14L8 -12${VOLTAGE}`},
        CSW: {prefix: 'W', value: '', pins: OUT.concat(CONTROL), box: FOUR, path: `M20 -40V-14M20 40V14M20 14L8 -12${CURRENT}`,
            fill: DOWN},
        E: {prefix: 'E', value: '10', pins: OUT.concat(CONTROL), box: FOUR, path: DIAMOND + PLUSMINUS + VOLTAGE},
        H: {prefix: 'H', value: '1k', pins: OUT.concat(CONTROL), box: FOUR, path: DIAMOND + PLUSMINUS + CURRENT, fill: DOWN},
        // In SPICE a current flows through the source from the first node to the second. Here it leaves at the top.
        G: {prefix: 'G', value: '1m', pins: [[1, 2], [1, -2]].concat(CONTROL), box: FOUR, path: DIAMOND + ARROW + VOLTAGE},
        F: {prefix: 'F', value: '10', pins: [[1, 2], [1, -2]].concat(CONTROL), box: FOUR, path: DIAMOND + ARROW + CURRENT,
            fill: DOWN},
        B: {prefix: 'B', value: 'V=2*v(in)', pins: [[0, -2], [0, 2]], box: [-1, -1.4, 1, 1.4],
            path: 'M0 -40V-18L16 0L0 18V40M0 18L-16 0L0 -18M-4 -7V7H1a3.5 3.5 0 0 0 0 -7H-4M1 0a3.5 3.5 0 0 0 0 -7H-4'},
        K: {prefix: 'K', value: '', pins: [[-2, -2], [-2, 2], [2, -2], [2, 2]], box: [-1.2, -1.8, 1.2, 1.8],
            path: 'M-40 -40H-14V-24a7 6 0 0 1 0 12a7 6 0 0 1 0 12a7 6 0 0 1 0 12a7 6 0 0 1 0 12V40H-40' +
                'M40 -40H14V-24a7 6 0 0 0 0 12a7 6 0 0 0 0 12a7 6 0 0 0 0 12a7 6 0 0 0 0 12V40H40M-2.5 -26V26M2.5 -26V26',
            fill: 'M-22 -28a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0M17 -28a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0'},
        T: {prefix: 'T', value: '', pins: LINE, box: LINEBOX, path: LINES},
        LTRA: {prefix: 'O', value: '', pins: LINE, box: LINEBOX,
            path: `${LINES}M-24 -20L-18 -24L-10 -16L-2 -24L6 -16L14 -24L20 -20`},
        TXL: {prefix: 'Y', value: '', pins: LINE, box: LINEBOX, path: `${LINES}M-24 -20H-8L-4 -24L4 -16L8 -20H24`},
        CPL: {prefix: 'P', value: '', pins: [[-3, -2], [-3, 0], [-3, 2], [3, -2], [3, 0], [3, 2]], box: [-1.9, -2.4, 1.9, 2.4],
            path: 'M-60 -40H-36M36 -40H60M-60 0H-36M36 0H60M-60 40H-36M36 40H60M-36 -46H36V-34H-36ZM-36 -6H36V6H-36Z' +
                'M-36 34H36V46H-36ZM0 -30V-10M-4 -26L0 -30L4 -26M-4 -14L0 -10L4 -14'},
        URC: {prefix: 'U', value: '', pins: [[-2, 0], [2, 0], [0, 2]], box: [-1.4, -0.8, 1.4, 1.2],
            path: 'M-40 0H-26M26 0H40M-26 -7H26V7H-26ZM-26 14H26M0 14V40'},
        // One XSPICE block. The board draws the real one; this is for the button.
        XS: {prefix: 'A', value: 'gain', pins: [[-3, 0], [3, 0]], box: [-2.2, -0.8, 2.2, 0.8],
            path: 'M-40 0H-24M24 0H40M-24 -20H24V20H-24ZM-12 -8L0 8L12 -8M-12 8L0 -8L12 8'},
    };

    // Parts that are described only by NAME=VALUE pairs, with the values they start from.
    const VALUES = {
        SW: {VT: '2.5', VH: '0.1', RON: '1', ROFF: '1meg'},
        CSW: {IT: '1m', IH: '0.1m', RON: '1', ROFF: '1meg'},
        K: {L1: '10m', L2: '40m', K: '0.999'},
        T: {Z0: '50', TD: '10n'},
        LTRA: {R: '0.1', L: '250n', C: '100p', LEN: '10'},
        TXL: {R: '0.1', L: '250n', G: '0', C: '100p', LENGTH: '10'},
        CPL: {R: '0.1', L: '250n', LM: '50n', C: '100p', CM: '10p', LENGTH: '1'},
        URC: {RPERL: '1k', CPERL: '100n', L: '1', N: '10'},
    };

    // The model values that a type starts from, and an example.
    const FETS = 'W=10u L=1u';
    const MODELS = {
        NMOS4: {preset: 'VTO=1 KP=2m', example: 'VTO=1 KP=100u W=10u L=1u GAMMA=0.5 PHI=0.7'},
        PMOS4: {preset: 'VTO=-1 KP=2m', example: 'VTO=-1 KP=40u W=20u L=1u GAMMA=0.5 PHI=0.7'},
        NVDMOS: {preset: 'VTO=3 KP=5', example: 'VTO=3 KP=5 RD=20m RS=10m CGS=1n CGDMAX=1n CGDMIN=0.1n CJO=1n'},
        PVDMOS: {preset: 'VTO=-3 KP=5', example: 'VTO=-3 KP=5 RD=20m RS=10m CGS=1n CGDMAX=1n CGDMIN=0.1n CJO=1n'},
        NJF: {preset: 'VTO=-2 BETA=1m', example: 'VTO=-3 BETA=1.3m LAMBDA=2m IS=33f CGS=2p CGD=1.6p'},
        PJF: {preset: 'VTO=-2 BETA=1m', example: 'VTO=-2 BETA=1m LAMBDA=10m CGS=3p CGD=3p'},
        NMF: {preset: 'VTO=-2 BETA=2.5m', example: 'VTO=-1.3 BETA=30m ALPHA=2.5 LAMBDA=50m CGS=1p CGD=0.1p'},
        PMF: {preset: 'VTO=-2 BETA=2.5m', example: 'VTO=-1.3 BETA=30m ALPHA=2.5 LAMBDA=50m CGS=1p CGD=0.1p'},
    };

    // The models that ngspice has for a kind of transistor: [LEVEL, name, values to start from, VERSION].
    // The first is the one without a LEVEL. An n in front of a value turns its sign for a P type.
    const MOS = [
        [1, 'Shichman-Hodges'], [2, 'Grove-Frohman', `nVTO=1 KP=100u ${FETS}`], [3, 'semi-empirical', `nVTO=1 KP=100u ${FETS}`],
        [6, 'Sakurai-Newton', `nVTO=1 ${FETS}`], [9, 'modified level 3', `nVTO=1 KP=100u ${FETS}`],
        [4, 'BSIM1', `VFB=-0.8 PHI=0.7 K1=0.6 MUZ=600 TOX=0.02 VDD=5 ${FETS}`],
        [5, 'BSIM2', `VFB=-0.8 PHI=0.7 K1=0.6 MU0=600 MUS0=650 TOX=0.02 VDD=5 VGG=5 VBB=5 ${FETS}`],
        [8, 'BSIM3 3.3', FETS], [8, 'BSIM3 3.2', FETS, '3.2'], [8, 'BSIM3 3.1', FETS, '3.1'],
        [8, 'BSIM3 3.0', FETS, '3.0'],
        [14, 'BSIM4 4.8', FETS], [14, 'BSIM4 4.7', FETS, '4.7'], [14, 'BSIM4 4.6', FETS, '4.6'],
        [14, 'BSIM4 4.5', FETS, '4.5'],
        [10, 'BSIMSOI 4', FETS], [55, 'BSIMSOI FD', FETS], [56, 'BSIMSOI DD', FETS], [57, 'BSIMSOI PD', FETS],
        [60, 'STAG SOI3', `nVTO=1 NSUB=1e17 TB=0.3u TOF=20n TOB=0.4u ${FETS}`],
        [68, 'HiSIM2', FETS], [73, 'HiSIM_HV 2', 'W=20u L=2u'],
        [73, 'HiSIM_HV 1', 'W=20u L=2u', '1.24'],
    ];
    // HICUM finds no solution as a PNP transistor.
    const BJT = [[1, 'Gummel-Poon'], [4, 'VBIC'], [8, 'HICUM 2']];
    const JFETS = [[1, 'Shichman-Hodges'], [2, 'Parker-Skellern', 'VTO=-2 BETA=1m']];
    // The model values nVTO=-1 become VTO=-1 for an N type and VTO=1 for a P type.
    const HFETS = [[5, 'HFET 1', 'nVTO=-1 W=20u L=1u'], [6, 'HFET 2', 'nVTO=-1 W=20u L=1u']];
    const MESFETS = [[1, 'Statz'], [2, 'MESA 1', 'W=20u L=1u'], [3, 'MESA 2', 'W=20u L=1u'], [4, 'MESA 3', 'W=20u L=1u'],
        ...HFETS];
    const LEVELS = {NMOS: MOS, PMOS: MOS, NMOS4: MOS, PMOS4: MOS, NPN: BJT, PNP: BJT.slice(0, 2),
        NJF: JFETS, PJF: JFETS, NMF: MESFETS, PMF: [MESFETS[0], ...HFETS]};

    // The models of a type, as [{key, name, text}]. The text is what goes into the model values.
    const signed = (type) => (all, key, minus) => `${key}=${(type[0] === 'P') === !minus ? '-' : ''}`;
    const levels = (type) => (LEVELS[type] || []).map(([level, name, start, version], i) => ({
        key: `${level}${version ? ' ' + version : ''}`,
        name: `LEVEL ${level} \u2013 ${name}`,
        text: i ? [`LEVEL=${level}`, version ? `VERSION=${version}` : '', (start || '').replace(/\bn([A-Z]+)=(-?)/g,
            signed(type))].filter((t) => t).join(' ') : '',
    }));
    const levelOf = (model) => Number(model.LEVEL || 1);
    // The key of the model that these values choose, or an empty text for one that is not in the list.
    const levelKey = (type, model) => {
        const list = levels(type).map((l) => l.key);
        const own = `${levelOf(model)} ${String(model.VERSION || '').split('.').slice(0, 2).join('.')}`.trim();
        return [own, String(levelOf(model))].find((k) => list.includes(k)) || '';
    };

    const NUMBER = '[+-]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?[a-z]*';
    const ARRAY = `\\[\\s*${NUMBER}(?:\\s+${NUMBER})*\\s*\\]`;
    const PAIR = new RegExp(`^\\s*([a-z]\\w*)\\s*=\\s*(${NUMBER}(?:\\.\\d+)?|true|false|${ARRAY})(?=\\s|$)`, 'i');

    // Reads NAME=VALUE pairs. A value is a number, true, false, or [1 2 3]. Null when there is anything else. SPICE makes no
    // difference between VT and vt, so the names get one form.
    const readPairs = (text, upper) => {
        const values = {};
        let rest = String(text);
        while (rest.trim()) {
            const m = PAIR.exec(rest);
            if (!m) {
                return null;
            }
            values[upper ? m[1].toUpperCase() : m[1].toLowerCase()] = m[2]
                .replace(/\s+/g, ' ').replace(/\[ | \]/g, (b) => b.trim());
            rest = rest.slice(m[0].length);
        }
        return values;
    };
    const writePairs = (values) => Object.keys(values).map((k) => `${k}=${values[k]}`).join(' ');

    // The XSPICE blocks. Pins with ? can stay open. In the line, {in} is the node of the pin "in".
    const BLOCKS = {};
    const add = (group, name, ins, outs, values, line, more) => {
        const [i, o] = [ins, outs].map((t) => t.split(' ').filter((p) => p));
        BLOCKS[name] = Object.assign({group, name, ins: i.map((p) => p.replace('?', '')), outs: o.map((p) => p.replace('?', '')),
            optional: i.concat(o).filter((p) => p.includes('?')).map((p) => p.replace('?', '')), values: readPairs(values),
            line: line || i.concat(o).map((p) => `{${p.replace('?', '')}}`).join(' ')}, more);
    };
    const analog = (...row) => add('analog', ...row);
    analog('gain', 'in', 'out', 'gain=2 in_offset=0 out_offset=0');
    analog('summer', 'a b', 'out', 'in_gain=[1 1] in_offset=[0 0] out_gain=1 out_offset=0', '[{a} {b}] {out}');
    analog('mult', 'a b', 'out', 'in_gain=[1 1] in_offset=[0 0] out_gain=1 out_offset=0', '[{a} {b}] {out}');
    analog('divide', 'num den', 'out', 'num_gain=1 den_gain=1 den_lower_limit=1n out_gain=1');
    analog('int', 'in', 'out', 'gain=1k in_offset=0 out_lower_limit=-1e12 out_upper_limit=1e12 out_ic=0');
    analog('d_dt', 'in', 'out', 'gain=1m out_offset=0 out_lower_limit=-1e12 out_upper_limit=1e12');
    analog('s_xfer', 'in', 'out', 'gain=1 num_coeff=[1] den_coeff=[1m 1] int_ic=[0]');
    analog('xfer', 'in', 'out', 'table=[1 0 0 1k -3 -45 10k -20 -84] db=true');
    analog('limit', 'in', 'out', 'gain=1 in_offset=0 out_lower_limit=-1 out_upper_limit=1 limit_range=1m');
    analog('climit', 'in upper lower', 'out', 'gain=1 in_offset=0 limit_range=1m');
    analog('ilimit', 'in vp vn', 'out', 'gain=1 r_out_source=1 r_out_sink=1 i_limit_source=10m i_limit_sink=10m');
    analog('hyst', 'in', 'out', 'in_low=2.4 in_high=2.6 hyst=0.5 out_lower_limit=0 out_upper_limit=5');
    analog('slew', 'in', 'out', 'rise_slope=1e6 fall_slope=1e6');
    analog('delay', 'in ctl?', 'out', 'delay=1m has_delay_cnt=false delmin=0 delmax=1m', '{in} {out} {ctl}');
    analog('pwl', 'in', 'out', 'x_array=[-1 0 1] y_array=[0 0 5] input_domain=0.01 fraction=true');
    analog('multi_input_pwl', 'a b', 'out', 'x=[0 5] y=[0 5]', '[{a} 0 {b} 0] ({out} 0)');
    ['sine', 'square', 'triangle'].forEach((name) =>
        analog(name, 'ctl', 'out', 'cntl_array=[0 5] freq_array=[1k 10k] out_low=0 out_high=5'));
    analog('oneshot', 'clk ctl? clr?', 'out', 'pw_array=[1m 1m] cntl_array=[0 1] clk_trig=2.5 pos_edge_trig=true out_low=0 ' +
        'out_high=5 rise_time=1u fall_time=1u');
    // The current leaves at the output when plus is higher than minus.
    analog('ota', 'plus minus', 'out', 'gm=1m', '({minus} {plus}) {out}');

    // Parts with two or three equal pins.
    const device = (...row) => add('devices', ...row);
    device('aswitch', 'ctl', 'a b', 'cntl_off=1 cntl_on=4 r_off=1meg r_on=1 log=true', '{ctl} ({a} {b})');
    device('pswitch', 'cp cn', 'a b', 'cntl_off=1 cntl_on=4 r_off=1meg r_on=1', '({cp} {cn}) ({a} {b})');
    device('potentiometer', 'a b', 'wiper', 'r=10k position=0.5 log=false', '{a} {wiper} {b}');
    device('zener', 'a', 'k', 'v_breakdown=5.1 i_breakdown=20m r_breakdown=1 i_rev=1u i_sat=1p', '({a} {k})');
    device('sidiode', 'a', 'k', 'ron=10m roff=1e6 vfwd=0.7', '({a} {k})');
    device('memristor', 'a', 'b', 'rmin=1k rmax=10k rinit=7k alpha=0 beta=1e6 vt=0.2', '({a} {b})');
    device('capacitoric', 'a', 'b', 'c=1u ic=0', '({a} {b})');
    device('inductoric', 'a', 'b', 'l=1m ic=0', '({a} {b})');
    device('lcouple', 'a b', 'm1 m2', 'num_turns=100', '({a} {b}) ({m1} {m2})');
    device('core', 'm1', 'm2', 'H_array=[-1000 -500 -250 -125 0 125 250 500 1000] ' +
        'B_array=[-3.13m -2.63m -1.93m -0.625m 0 0.625m 1.93m 2.63m 3.13m] area=0.01 length=0.01', '({m1} {m2})');
    device('cmeter', 'in', 'out', 'gain=1e6');
    device('lmeter', 'in', 'out', 'gain=1e3');
    device('seegen', 'ctl? mon?', 'out', 'tdelay=1u tperiod=10u let=10 cdepth=1', '{ctl} {mon} [%i({out})]');

    // Lines for high frequencies. The other end of each port is ground.
    const ports = (names) => [0, 1].map(() => names.map((p) => `({${p}} 0)`).join(' ')).join(' ');
    const line = (...row) => add('lines', ...row);
    line('tline', 'p1', 'p2', 'l=0.1 z=50 a=0', ports(['p1', 'p2']));
    line('mlin', 'p1', 'p2', 'l=50m w=1m er=9.8 h=1m t=35u tand=0.2m', ports(['p1', 'p2']));
    line('cpline', 'p1 p2', 'p4 p3', 'l=0.1 ze=60 zo=40 ere=1 ero=1', ports(['p1', 'p2', 'p3', 'p4']));
    line('cpmlin', 'p1 p2', 'p4 p3', 'l=50m w=1m s=0.3m er=9.8 h=1m t=35u tand=0.2m', ports(['p1', 'p2', 'p3', 'p4']));
    line('msopen', 'p1', '', 'w=1m er=9.8 h=1m t=35u', '({p1} 0)');

    // Digital blocks. ngspice puts the interfaces to the analog parts by itself.
    const digital = (name, ins, outs, values, text, more) => add('digital', name, ins, outs, values, text,
        Object.assign({digital: true}, more));
    ['and', 'nand', 'or', 'nor', 'xor', 'xnor'].forEach((name) =>
        digital(`d_${name}`, 'a b', 'y', 'rise_delay=10n fall_delay=10n', '[{a} {b}] {y}'));
    ['d_inverter', 'd_buffer'].forEach((name) => digital(name, 'a', 'y', 'rise_delay=10n fall_delay=10n'));
    digital('d_tristate', 'a en', 'y', 'delay=10n');
    digital('d_open_c', 'a', 'y', 'open_delay=10n fall_delay=10n');
    digital('d_open_e', 'a', 'y', 'rise_delay=10n open_delay=10n');
    digital('d_pullup', '', 'y', 'load=1p');
    digital('d_pulldown', '', 'y', 'load=1p');
    const CLOCKED = 'clk_delay=10n set_delay=10n reset_delay=10n ic=0';
    digital('d_dff', 'd clk set? rst?', 'q? qn?', CLOCKED);
    digital('d_jkff', 'j k clk set? rst?', 'q? qn?', CLOCKED);
    digital('d_tff', 't clk set? rst?', 'q? qn?', CLOCKED);
    digital('d_srff', 's r clk set? rst?', 'q? qn?', CLOCKED);
    digital('d_dlatch', 'd en set? rst?', 'q? qn?', 'data_delay=10n enable_delay=10n ic=0');
    digital('d_srlatch', 's r en set? rst?', 'q? qn?', 'sr_delay=10n enable_delay=10n ic=0');
    digital('d_fdiv', 'in', 'out', 'div_factor=2 high_cycles=1 i_count=0');
    digital('d_lut', 'a b', 'y', 'table_values=0110 rise_delay=10n fall_delay=10n', '[{a} {b}] {y}', {text: 'table_values'});
    digital('d_genlut', 'a b', 'y z', 'table_values=01100001 rise_delay=[10n 10n] fall_delay=[10n 10n] input_load=[1p 1p] ' +
        'input_delay=[0 0]', '[{a} {b}] [{y} {z}]', {text: 'table_values'});
    digital('d_ram', 'd a0 a1 we cs', 'q', 'ic=0 read_delay=100n select_value=1', '[{d}] [{q}] [{a1} {a0}] {we} [{cs}]');
    digital('d_osc', 'ctl', 'out', 'cntl_array=[0 5] freq_array=[1k 10k] duty_cycle=0.5', '', {analog: ['ctl']});
    digital('d_pwm', 'ctl', 'out', 'cntl_array=[0 5] dc_array=[0 1] frequency=1k', '', {analog: ['ctl']});
    // These work with real numbers that change in steps, on nodes of their own.
    digital('d_to_real', 'a en', 'r', 'zero=0 one=1 delay=1n', '', {real: ['r']});
    digital('real_gain', 'r', 'y', 'gain=1 in_offset=0 out_offset=0 delay=1n', '', {real: ['r', 'y']});
    digital('real_delay', 'r clk', 'y', 'delay=1n', '', {real: ['r', 'y']});
    digital('real_to_v', 'r', 'out', 'gain=1 transition_time=1n', '', {real: ['r'], analog: ['out']});

    /**
     * Reads the value of a block on the board: "gain gain=5".
     *
     * @param {String} value
     * @returns {Object|null} {block, values, pins: [{name, input, optional, kind: analog, digital or real}]}
     */
    const find = (value) => {
        const m = /^\s*(\w+)([^]*)$/.exec(String(value));
        const name = m ? m[1].toLowerCase() : '';
        const block = Object.prototype.hasOwnProperty.call(BLOCKS, name) ? BLOCKS[name] : null;
        const own = block ? readPairs(m[2]) : null;
        if (!own) {
            return null;
        }
        const kind = (pin) => {
            const list = ['analog', 'real'].find((k) => (block[k] || []).includes(pin));
            return list || (block.digital ? 'digital' : 'analog');
        };
        return {block, values: Object.assign({}, block.values, own), pins: block.ins.concat(block.outs).map((pin, i) =>
            ({name: pin, input: i < block.ins.length, optional: block.optional.includes(pin), kind: kind(pin)}))};
    };

    // The two lines of a block. nodes: the names of the nodes, or null for a pin that is open.
    const blockLines = (name, found, nodes) => {
        const {block, values, pins} = found;
        const at = (pin) => nodes[pins.findIndex((p) => p.name === pin)] || 'null';
        const model = `BLOCK_${name}`;
        const written = Object.keys(values).map((k) => `${k}=${k === block.text ? `"${values[k]}"` : values[k]}`);
        return [`${name} ${block.line.replace(/\{(\w+)\}/g, (m, pin) => at(pin))} ${model}`,
            `.model ${model} ${block.name}(${written.join(' ')})`];
    };

    // The lines of the other parts that have NAME=VALUE pairs or one number. Names with # stay out of the results.
    const partLines = (type, name, n, value, values) => {
        const pairs = (keys) => keys.filter((k) => values[k] !== undefined).map((k) => `${k}=${values[k]}`).join(' ');
        const rest = (keys) => pairs(Object.keys(values).filter((k) => !keys.includes(k)));
        const model = `MODEL_${name}`;
        const sense = `V${name}#c`;
        const senses = `${sense} ${n[2]} ${n[3]} 0`;
        return ({
            SW: () => [`${name} ${n.join(' ')} ${model}`, `.model ${model} SW(${rest([])})`],
            CSW: () => [senses, `${name} ${n[0]} ${n[1]} ${sense} ${model}`, `.model ${model} CSW(${rest([])})`],
            E: () => [`${name} ${n.join(' ')} ${value}`],
            G: () => [`${name} ${n.join(' ')} ${value}`],
            F: () => [senses, `${name} ${n[0]} ${n[1]} ${sense} ${value}`],
            H: () => [senses, `${name} ${n[0]} ${n[1]} ${sense} ${value}`],
            B: () => [`${name} ${n.join(' ')} ${value}`],
            // The small resistors keep a coil without resistance from making a loop with a voltage source.
            K: () => [`R${name}#1 ${n[0]} ${name}#1 1u`, `L${name}#1 ${name}#1 ${n[1]} ${values.L1}`,
                `R${name}#2 ${n[2]} ${name}#2 1u`, `L${name}#2 ${name}#2 ${n[3]} ${values.L2}`,
                `${name} L${name}#1 L${name}#2 ${values.K}`],
            T: () => [`${name} ${n.join(' ')} ${rest([])}`],
            LTRA: () => [`${name} ${n.join(' ')} ${model}`, `.model ${model} LTRA(${rest([])})`],
            TXL: () => [`${name} ${n.join(' ')} ${model}`, `.model ${model} TXL(${rest([])})`],
            // Two equal lines: L and C of one line, LM and CM between them.
            CPL: () => [`${name} ${n.join(' ')} ${model}`, `.model ${model} CPL(R=${values.R} 0 ${values.R} ` +
                `L=${values.L} ${values.LM} ${values.L} G=0 0 0 C=${values.C} -${values.CM} ${values.C} ${pairs(['LENGTH'])})`],
            URC: () => [`${name} ${n.join(' ')} ${model} ${pairs(['L', 'N'])}`, `.model ${model} URC(${rest(['L', 'N'])})`],
        })[type]();
    };

    return {TYPES, VALUES, MODELS, BLOCKS, levels, levelOf, levelKey, readPairs, writePairs, find, blockLines, partLines};
});

})(defineAs("filter_ngspice/devices"));
(function(define) {
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * The drawing board for circuits.
 *
 * @module     filter_ngspice/editor
 * @copyright  2026 Adriano Ruseler
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define(['filter_ngspice/schematic', 'filter_ngspice/logic', 'filter_ngspice/devices', 'filter_ngspice/opamps',
    'filter_ngspice/models', 'filter_ngspice/highlight', 'filter_ngspice/parameters', 'filter_ngspice/csv'],
function(S, Logic, Devices, Opamps, Models, Highlight, Parameters, Csv) {
    const GRID = 20;
    // How many boxes for extra lines there are in the page: each needs its own id.
    let areas = 0;
    // The same for the help texts and the tables of parameters.
    let boards = 0;
    let tables = 0;
    const NS = 'http://www.w3.org/2000/svg';
    const INK = '#1f2937';
    const PICK = '#0f6cbf';
    const PALETTE = ['R', 'C', 'L', 'V', 'I', 'GND', 'LABEL', 'AM', 'D', 'LED', 'ZENER', 'NPN', 'PNP', 'NMOS', 'PMOS', 'OPAMP',
        'TIMER', 'PWM', 'IC'];
    // The button "More parts" shows these.
    const MORE = [['NMOS4', 'PMOS4', 'NVDMOS', 'PVDMOS', 'NJF', 'PJF', 'NMF', 'PMF'], ['SW', 'CSW', 'E', 'G', 'F', 'H', 'B'],
        ['K', 'T', 'LTRA', 'TXL', 'CPL', 'URC'], ['XS']];

    // Source shapes: how to read the value, its fields with first values, and how to write it.
    const SOURCES = {
        dc: {match: /^(?:dc\s+)?([^\s(]+)$/i, fields: [['level', '5']], write: (f) => f[0]},
        sine: {match: /^sin\s*\(\s*(\S+)\s+(\S+)\s+(\S+?)\s*\)$/i,
            fields: [['offset', '0'], ['amplitude', '5'], ['frequency', '1k']],
            write: (f) => `SIN(${f.join(' ')})`},
        pulse: {match: /^pulse\s*\(\s*(\S+)\s+(\S+)\s+0\s+\S+\s+\S+\s+(\S+)\s+(\S+?)\s*\)$/i,
            fields: [['low', '0'], ['high', '5'], ['ontime', '5m'], ['period', '10m']],
            write: (f) => {
                const edge = (S.spiceNumber(f[3]) / 1e5 || 1e-9).toExponential(0);
                return `PULSE(${f[0]} ${f[1]} 0 ${edge} ${edge} ${f[2]} ${f[3]})`;
            }},
        ac: {match: /^dc\s+(\S+)\s+ac\s+(\S+)$/i, fields: [['level', '0'], ['acamplitude', '1']],
            write: (f) => `DC ${f[0]} AC ${f[1]}`},
        custom: {match: /^(.*)$/, fields: [['spicetext', '']], write: (f) => f[0]},
    };

    const stepOf = (stop, count) => ((S.spiceNumber(stop) || 1e-3) / count).toExponential(2);
    const ANALYSES = {
        op: {match: /^\.op$/i, fields: [], write: () => '.op'},
        tran: {match: /^\.tran\s+\S+\s+(\S+)(?:\s+0\s+\S+)?(\s+uic)?$/i,
            fields: [['stoptime', '5m'], ['startempty', ' uic', 'check']],
            write: (f) => `.tran ${stepOf(f[0], 500)} ${f[0]} 0 ${stepOf(f[0], 500)}${f[1] ? ' uic' : ''}`},
        acsweep: {match: /^\.ac\s+dec\s+\d+\s+(\S+)\s+(\S+)$/i, fields: [['fromfrequency', '1'], ['tofrequency', '100k']],
            write: (f) => `.ac dec 40 ${f[0]} ${f[1]}`},
        dcsweep: {match: /^\.dc\s+(\S+)\s+(\S+)\s+(\S+)\s+(\S+)$/i,
            fields: [['source', 'V1', 'source'], ['from', '0'], ['to', '5'], ['step', '0.05']], write: (f) => `.dc ${f.join(' ')}`},
        custom: {match: /^(.*)$/, fields: [['spicetext', '.op']], write: (f) => (f[0].trim()[0] === '.' ? f[0].trim() : '.op')},
    };

    const recognise = (forms, text) => {
        const key = Object.keys(forms).find((k) => forms[k].match.test(text.trim()));
        return [key, forms[key].match.exec(text.trim()).slice(1)];
    };

    const svgEl = (tag, attrs, text) => {
        const node = document.createElementNS(NS, tag);
        Object.keys(attrs).forEach((k) => node.setAttribute(k, attrs[k]));
        if (text !== undefined) {
            node.textContent = text;
        }
        return node;
    };

    const el = (tag, className, text) => {
        const node = document.createElement(tag);
        node.className = className || '';
        if (text !== undefined) {
            node.textContent = text;
        }
        return node;
    };

    const symbol = (part, colour) => {
        const t = S.shapeOf(part);
        const g = svgEl('g', {fill: 'none', stroke: colour, 'stroke-width': 2,
            'stroke-linejoin': 'round', 'stroke-linecap': 'round'});
        g.append(svgEl('path', {d: t.path}));
        if (t.fill) {
            g.append(svgEl('path', {d: t.fill, fill: colour, 'stroke-width': 1}));
        }
        return g;
    };

    // The value as shown beside the part.
    const caption = (part) => {
        if (part.type === 'V' || part.type === 'I') {
            const [key, f] = recognise(SOURCES, part.value);
            const unit = part.type === 'V' ? 'V' : 'A';
            return {dc: () => f[0] + unit, sine: () => `${f[1]}${unit} ${f[2]}Hz`, pulse: () => `${f[0]}\u2192${f[1]}${unit}`,
                ac: () => `AC ${f[1]}${unit}`, custom: () => part.value.slice(0, 18)}[key]();
        }
        if ('EFGH'.includes(part.type)) {
            return S.cleanNumber(part.value).replace('meg', 'M') + ({G: 'S', H: '\u03a9'}[part.type] || '');
        }
        if (part.type === 'B' || part.type === 'K' || part.type === 'T') {
            const values = Object.assign({}, Devices.VALUES[part.type], Devices.readPairs(part.value, true));
            const text = {B: part.value.slice(0, 22), K: `${values.L1}:${values.L2}`, T: `${values.Z0}\u03a9 ${values.TD}s`};
            return text[part.type];
        }
        const real = Models.find(part.type, part.value);
        if (real) {
            return real.name;
        }
        const unit = {R: '\u03a9', C: 'F', L: 'H', ZENER: 'V'}[part.type] || '';
        return unit ? S.cleanNumber(S.split(part).value).replace('meg', 'M') + unit : '';
    };

    // What was copied last. Boards that share it also use the clipboard of the computer; others keep it in this page.
    const CLIPBOARD = 'filter_ngspice:clipboard';
    let memory = '';

    // Puts text on the clipboard of the computer. Sites without https have only the old way.
    const copyText = async(text, near) => {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (e) {
            const active = document.activeElement;
            const area = el('textarea');
            area.value = text;
            area.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
            (near || document.body).append(area);
            area.select();
            let done = false;
            try {
                done = document.execCommand('copy');
            } catch (error) {
                done = false;
            }
            area.remove();
            if (active) {
                active.focus({preventScroll: true});
            }
            return done;
        }
    };

    // Reads a drawing from text, also from the code for a Moodle page. Null when there is none.
    const readDrawing = (text) => {
        const plain = String(text || '').slice(0, 100000).replace(/<[^>]*>/g, '\n').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
            .replace(/&amp;/g, '&').replace(/\u00a0/g, ' ');
        const drawing = S.parse(plain);
        drawing.hasAnalysis = /^\s*\.\w/m.test(plain);
        return drawing.parts.length + drawing.wires.length ? drawing : null;
    };

    // Moves or turns a group. map() gives the new place of a point. Wires that leave the group stretch.
    const transform = (circuit, parts, wires, map, orient, swap) => {
        const moving = [].concat(...parts.map(S.pinsOf), ...wires.map((w) => [w.a, w.b]));
        const isMoving = (p) => moving.some((q) => S.same(p, q));
        const still = [].concat(...circuit.parts.filter((p) => !parts.includes(p)).map(S.pinsOf));
        // Pins that touched without a wire stay connected.
        const links = still.filter((p, i) => isMoving(p) && still.findIndex((q) => S.same(p, q)) === i)
            .map((p) => ({a: p, b: map(p), first: 'h'}));
        const loose = [];
        circuit.wires.forEach((w) => {
            const [i, j] = [isMoving(w.a), isMoving(w.b)];
            w.a = i ? map(w.a) : w.a;
            w.b = j ? map(w.b) : w.b;
            if (i && j) {
                w.first = swap ? {h: 'v', v: 'h'}[w.first] : w.first;
            } else if (i || j) {
                loose.push(w);
            }
        });
        parts.forEach((p) => {
            [p.x, p.y] = map([p.x, p.y]);
            Object.assign(p, orient ? orient(p) : {});
        });
        circuit.wires.push(...links);
        loose.concat(links).forEach((w) => S.chooseCorner(circuit, w));
    };

    // Left, top, right and bottom of a group.
    const bounds = (parts, wires) => {
        const points = [].concat(...parts.map((p) => [[p.x, p.y], ...S.pinsOf(p)]), ...wires.map(S.wirePath));
        const [xs, ys] = [points.map((p) => p[0]), points.map((p) => p[1])];
        return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    };

    // The nearest step to the wanted one that keeps the group on the board.
    const fit = ([l, t, r, b], dx, dy) => [Math.max(-l, Math.min(S.WIDTH - r, dx)), Math.max(-t, Math.min(S.HEIGHT - b, dy))];

    /**
     * Builds the board.
     *
     * @param {string} original The drawing to start from
     * @param {string} saved The student's own copy, or an empty string
     * @param {Object} texts Language strings
     * @param {Function} onChange Called with the text of the drawing after each change
     * @param {Object} options {readonly, lock: keep the parts of original, allowed: types that can be added, or null,
     *     page: part of a page and not of a question, share: use the clipboard of the computer, fixed: only the values
     *     of the parts and the analysis can change}
     * @returns {Object} {root, palette, reset, circuit}
     */
    const create = (original, saved, texts, onChange, options) => {
        options = options || {};
        let circuit = S.parse(saved || original);
        let tool = 'select';
        let selected = {parts: [], wires: []};
        let draft = null;
        let drag = null;
        let ghost = null;
        let marquee = null;
        let pointer = null;
        let notice = '';
        let pasted = {text: '', count: 0};
        let history = [S.serialize(circuit)];
        let at = 0;

        const root = el('div');
        const palette = el('div', 'd-flex flex-wrap mb-2');
        palette.style.gap = '4px';
        palette.setAttribute('role', 'group');
        palette.setAttribute('aria-label', texts.parts);
        const svg = svgEl('svg', {viewBox: `0 0 ${S.WIDTH * GRID} ${S.HEIGHT * GRID}`, width: '100%', tabindex: 0,
            role: 'application',
            'aria-label': texts.board, style: 'background:#fff;border:1px solid #cbd5e1;border-radius:6px;touch-action:none;' +
            'user-select:none;font:12px sans-serif;display:block'});
        const patternId = 'ngspice-grid-' + Math.random().toString(36).slice(2);
        const pattern = svgEl('pattern', {id: patternId, width: GRID, height: GRID, patternUnits: 'userSpaceOnUse',
            x: -GRID / 2, y: -GRID / 2});
        pattern.append(svgEl('circle', {cx: GRID / 2, cy: GRID / 2, r: 1, fill: '#cbd5e1'}));
        const defs = svgEl('defs', {});
        defs.append(pattern);
        const layer = svgEl('g', {});
        svg.append(defs, svgEl('rect', {width: S.WIDTH * GRID, height: S.HEIGHT * GRID, fill: `url(#${patternId})`}), layer);
        const hint = el('div', 'small text-muted my-1');
        const inspector = el('div', 'd-flex flex-wrap align-items-start my-2');
        const analysis = el('div', 'd-flex flex-wrap align-items-end my-2');
        inspector.style.gap = analysis.style.gap = '8px';

        // The part of the board in view, and how it is being moved.
        const FULL = S.WIDTH * GRID;
        const RATIO = S.HEIGHT / S.WIDTH;
        const MAX_ZOOM = 5;
        let view = {x: 0, y: 0, w: FULL};
        let panMode = false;
        let space = false;
        let hold = null;
        const touches = new Map();
        const zoomed = () => view.w < FULL - 0.5;
        const drawingCursor = () => {
            if (panMode) {
                return 'grab';
            }
            return tool === 'select' ? 'default' : 'crosshair';
        };
        const hintText = () => {
            if (options.fixed || notice) {
                return options.fixed ? texts.hintsim : notice;
            }
            if (S.TYPES[tool] || draft) {
                return S.TYPES[tool] ? texts.hintplace : texts.hintwire;
            }
            return circuit.parts.length ? '' : texts.hintempty;
        };

        const setView = (x, y, w) => {
            const width = Math.max(FULL / MAX_ZOOM, Math.min(FULL, w));
            const place = (v, size, all) => Math.max(0, Math.min(all - size, v));
            view = {x: place(x, width, FULL), y: place(y, width * RATIO, FULL * RATIO), w: width};
            svg.setAttribute('viewBox', `${view.x} ${view.y} ${view.w} ${view.w * RATIO}`);
            panMode = panMode && zoomed();
            wholeButton.textContent = `${Math.round(FULL / view.w * 100)}%`;
            zoomOutButton.disabled = !zoomed();
            zoomInButton.disabled = view.w <= FULL / MAX_ZOOM + 0.5;
            moveButton.disabled = !zoomed();
            moveButton.setAttribute('aria-pressed', String(panMode));
            moveButton.style.background = panMode ? '#dbeafe' : '';
            if (options.fixed || options.readonly) {
                // At full size a finger scrolls the page; zoomed in, it moves the circuit.
                svg.style.touchAction = zoomed() ? 'none' : 'pan-x pan-y';
                svg.style.cursor = zoomed() ? 'grab' : 'default';
            } else {
                svg.style.cursor = drawingCursor();
            }
        };
        // Zooms and keeps one point, in drawing units, where it is on the screen.
        const zoomAt = (factor, point) => {
            const w = Math.max(FULL / MAX_ZOOM, Math.min(FULL, view.w / factor));
            const [px, py] = point || [view.x + view.w / 2, view.y + view.w * RATIO / 2];
            setView(px - (px - view.x) * w / view.w, py - (py - view.y) * w / view.w, w);
        };
        const whole = () => setView(0, 0, FULL);
        const fitCircuit = () => {
            if (!circuit.parts.length && !circuit.wires.length) {
                whole();
                return;
            }
            const [l, t, r, b] = bounds(circuit.parts, circuit.wires).map((v) => v * GRID);
            const space = 3 * GRID;
            const w = Math.max(r - l + 2 * space, (b - t + 2 * space) / RATIO, FULL / 3);
            setView((l + r - w) / 2, (t + b - w * RATIO) / 2, w);
        };
        const place = (x, y) => {
            const p = new DOMPoint(x, y).matrixTransform(svg.getScreenCTM().inverse());
            return [p.x, p.y];
        };

        // Given parts can be moved and turned, but not changed or deleted.
        const given = options.lock ? S.parse(original).parts : [];
        const alike = (list, part) => list.filter((p) =>
            p.type === part.type && p.name === part.name && p.value === part.value).length;
        const isGiven = (part) => {
            const n = alike(given, part);
            return n > 0 && alike(circuit.parts, part) <= n;
        };
        const canAdd = (type) => !options.allowed || ['GND', 'LABEL', 'AM'].includes(type) || options.allowed.includes(type);

        const pick = (parts, wires) => {
            selected = {parts: parts || [], wires: wires || []};
        };
        const count = () => selected.parts.length + selected.wires.length;
        const selectedPart = () => (count() === 1 && selected.parts[0] || null);

        // The numbers of the pins of a chip, inside its box, with the names of the signals as tooltips.
        const drawPinNumbers = (part, outer, colour) => {
            const chip = Logic.find(part.value);
            if (!chip) {
                return;
            }
            S.pinsOf(part).forEach(([x, y], i) => {
                const [dx, dy] = [part.x - x, part.y - y];
                // From the pin into the box: along the row, whichever way the part is turned.
                const lying = part.turn % 2 === 0;
                const text = svgEl('text', {x: (x + (lying ? Math.sign(dx) * 1.18 : 0)) * GRID,
                    y: (y + (lying ? 0 : Math.sign(dy) * 1.18)) * GRID + 3.5,
                    'text-anchor': 'middle', 'font-size': 10, fill: colour},
                chip.pins[i].number);
                text.append(svgEl('title', {}, chip.pins[i].name));
                outer.append(text);
            });
        };

        // The names of the pins of a block, inside its box.
        const drawPinNames = (part, outer, colour) => {
            const found = Devices.find(part.value);
            S.pinsOf(part).forEach(([x, y], i) => {
                const [dx, dy] = [part.x - x, part.y - y];
                const lying = part.turn % 2 === 0;
                const right = lying ? dx < 0 : dy < 0;
                const place = lying ? {x: (x + Math.sign(dx) * 0.95) * GRID, y: y * GRID + 3} :
                    {x: 0, y: 0, transform: `translate(${x * GRID + 3} ${(y + Math.sign(dy) * 0.95) * GRID}) rotate(-90)`};
                // Turned text reads upwards, so its beginning is at the bottom.
                const anchor = right === lying ? 'end' : 'start';
                outer.append(svgEl('text', Object.assign(place, {'text-anchor': anchor, 'font-size': 9, fill: colour}),
                    found.pins[i].name));
            });
        };

        // The names of the pins of a timer inside its box, their numbers outside, and its own name in the middle.
        const drawTimer = (part, outer, colour) => {
            const [cx, cy] = [part.x * GRID, part.y * GRID];
            const put = (x, y, anchor, size, text) => outer.append(svgEl('text', {x, y, 'text-anchor': anchor, 'font-size': size,
                fill: colour}, text));
            const {pins, whole} = S.boxed(part);
            S.pinsOf(part).forEach(([px, py], i) => {
                const [x, y] = [px * GRID, py * GRID];
                const [right, down] = [Math.sign(x - cx), Math.sign(y - cy)];
                if (Math.abs(px - part.x) === 4) {
                    put(cx + right * 56, y + 3, right < 0 ? 'start' : 'end', 9, pins[i].name);
                    put(cx + right * 66, y - 4, 'middle', 9, pins[i].number);
                } else {
                    put(x, cy + (down < 0 ? -48 : 55), 'middle', 9, pins[i].name);
                    put(x + 4, cy + (down < 0 ? -65 : 72), 'start', 9, pins[i].number);
                }
            });
            put(cx + 4, cy - 14, 'middle', 12, part.name);
            put(cx + 4, cy + 22, 'middle', 12, whole);
        };

        // The same for a PWM controller, whose pins are so close that the names of a turned one have to stand.
        const drawController = (part, outer, colour) => {
            const [cx, cy] = [part.x * GRID, part.y * GRID];
            const {pins, whole} = S.boxed(part);
            const standing = part.turn % 2 === 1;
            const put = (x, y, anchor, text) => outer.append(svgEl('text', {'text-anchor': anchor, 'font-size': 9, fill: colour,
                transform: `translate(${x} ${y})${standing ? ' rotate(-90)' : ''}`}, text));
            S.pinsOf(part).forEach(([px, py], i) => {
                const [x, y] = [px * GRID, py * GRID];
                if (standing) {
                    const up = py < part.y;
                    put(x + 3, cy + (up ? -76 : 76), up ? 'end' : 'start', pins[i].name);
                    put(x - 3, cy + (up ? -90 : 90), 'middle', pins[i].number);
                } else {
                    const left = px < part.x;
                    put(cx + (left ? -76 : 76), y + 3, left ? 'start' : 'end', pins[i].name);
                    put(cx + (left ? -90 : 90), y - 3, 'middle', pins[i].number);
                }
            });
            [[-14, part.name], [6, whole]].forEach(([down, text]) =>
                outer.append(svgEl('text', {x: cx, y: cy + down, 'text-anchor': 'middle', 'font-size': 12, fill: colour}, text)));
        };

        // eslint-disable-next-line complexity
        const drawPart = (part, faint, plain) => {
            const colour = selected.parts.includes(part) && !plain ? PICK : INK;
            const outer = svgEl('g', {opacity: faint ? 0.4 : 1, 'data-part': part.name});
            const g = symbol(part, colour);
            g.setAttribute('transform', `translate(${part.x * GRID} ${part.y * GRID}) rotate(${part.turn * 90})` +
                (part.mirror ? ' scale(-1 1)' : ''));
            outer.append(g);
            const write = (x, y, text, anchor) => outer.append(svgEl('text', {x, y, 'text-anchor': anchor, fill: colour,
                stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke'}, text));
            const [cx, cy] = [part.x * GRID, part.y * GRID];
            if (part.type === 'LABEL') {
                write(cx + 7, cy - 8, part.value, 'start');
            } else if (S.realOpamp(part)) {
                const lying = part.turn % 2 === 0;
                // The texts stand beside the tip, where nothing else is.
                const [tipX, tipY] = S.pinsOf(part)[2];
                const [side, high] = [tipX < part.x ? -1 : 1, tipY < part.y];
                const lines = lying ? [-17, 27] : [high ? -32 : 26, high ? -18 : 40];
                [part.name, S.realOpamp(part).name].forEach((text, i) =>
                    write(cx + side * (lying ? 22 : 17), cy + lines[i], text, side < 0 ? 'end' : 'start'));
                S.pinsOf(part).slice(3).forEach(([x, y], i) => {
                    const place = lying ? {x: cx - 5, y: y * GRID + (y * GRID > cy ? -4 : 11), 'text-anchor': 'end'} :
                        {x: (x * GRID * 4 + cx) / 5, y: cy - 5, 'text-anchor': 'middle'};
                    outer.append(svgEl('text', Object.assign(place, {'font-size': 9, fill: colour}), i ? 'V\u2212' : 'V+'));
                });
            } else if (part.type === 'OPAMP') {
                write(cx, cy + 40, part.name, 'middle');
            } else if (part.type === 'PWM' && S.boxed(part)) {
                drawController(part, outer, colour);
            } else if (part.type === 'TIMER' && S.boxed(part)) {
                drawTimer(part, outer, colour);
            } else if (S.boxed(part)) {
                if (part.type === 'IC') {
                    drawPinNumbers(part, outer, colour);
                } else {
                    drawPinNames(part, outer, colour);
                }
                const [l, t, r, b] = S.boxOf(part).map((v) => v * GRID);
                const {chip, gate, block} = S.boxed(part);
                const value = chip ? chip.name + (gate ? ` (${gate + 1})` : '') : block.name;
                if (part.turn % 2) {
                    write(r + 5, (t + b) / 2 - 3, part.name, 'start');
                    write(r + 5, (t + b) / 2 + 12, value, 'start');
                } else {
                    write((l + r) / 2, t - 5, part.name, 'middle');
                    write((l + r) / 2, b + 14, value, 'middle');
                }
            } else if (part.type === 'URC') {
                // The third pin is on one side: the name goes to the other.
                const [x, y] = [part.x * 2 - S.pinsOf(part)[2][0], part.y * 2 - S.pinsOf(part)[2][1]];
                const anchor = ['end', 'middle', 'start'][Math.sign(x - part.x) + 1];
                write(cx + (x - part.x) * 7, cy + (y - part.y) * 7 + 4, part.name, anchor);
            } else if (['T', 'LTRA', 'TXL', 'CPL', 'K'].includes(part.type)) {
                const [l, t, r, b] = S.boxOf(part).map((v) => v * GRID);
                const text = caption(part) || part.type;
                write((l + r) / 2, t - 5, part.name, 'middle');
                write((l + r) / 2, b + 14, text, 'middle');
            } else if (S.TYPES[part.type].pins.length === 4 || /VDMOS$/.test(part.type)) {
                const [, , r] = S.boxOf(part).map((v) => v * GRID);
                // The pins of the substrate and of the control are at the sides.
                const shift = part.type.endsWith('4') ? 16 : 0;
                write(r + 5, cy - 3 - shift, part.name, 'start');
                write(r + 5, cy + 12 + shift, caption(part), 'start');
            } else if (part.type !== 'GND') {
                const three = S.TYPES[part.type].pins.length === 3;
                const pins = S.pinsOf(part);
                const lying = !three && pins[0][1] === pins[1][1];
                const value = caption(part);
                if (lying) {
                    write(cx, cy - 22, part.name, 'middle');
                    write(cx, cy + 28, value, 'middle');
                } else {
                    // Further away from a transistor, and from the arrows of an LED.
                    const x = cx + (three || part.type === 'LED' ? 27 : 21);
                    write(x, cy + (value ? -3 : 4), part.name, 'start');
                    write(x, cy + 12, value, 'start');
                }
            }
            return outer;
        };

        const drawWire = (w, colour, dash) => {
            const d = 'M' + S.wirePath(w).map((p) => p.map((v) => v * GRID).join(' ')).join('L');
            return svgEl('path', {d, fill: 'none', stroke: colour, 'stroke-width': 2, 'stroke-linejoin': 'round',
                'stroke-dasharray': dash || 'none'});
        };

        // Draws the circuit. plain: without what helps only while drawing, for a picture.
        const paint = (target, plain) => {
            circuit.wires.forEach((w) => target.append(drawWire(w, selected.wires.includes(w) && !plain ? PICK : INK)));
            circuit.parts.forEach((p) => target.append(drawPart(p, false, plain)));
            // Dots where three or more ends meet, small circles on open pins.
            const ends = {};
            const add = (p, pin) => {
                const k = String(p);
                ends[k] = ends[k] || {p, n: 0, pin: false};
                ends[k].n++;
                ends[k].pin = ends[k].pin || pin;
            };
            circuit.parts.forEach((part) => S.pinsOf(part).forEach((p) => add(p, true)));
            circuit.wires.forEach((w) => [w.a, w.b].forEach((p) => add(p, false)));
            Object.keys(ends).forEach((k) => {
                const {p, n} = ends[k];
                if (n > 2) {
                    target.append(svgEl('circle', {cx: p[0] * GRID, cy: p[1] * GRID, r: 4, fill: INK}));
                } else if (n === 1 && !plain) {
                    target.append(svgEl('circle', {cx: p[0] * GRID, cy: p[1] * GRID, r: 4, fill: '#fff', stroke: '#c2410c',
                        'stroke-width': 1.5}));
                }
            });
            // The names SPICE will use for the nodes without a label.
            const {nodes} = S.netlist(circuit);
            const done = new Set([...nodes.labels, '0']);
            circuit.wires.forEach((w) => {
                const name = nodes.name(w.a);
                if (done.has(name)) {
                    return;
                }
                done.add(name);
                const [p, q] = S.wirePath(w);
                const upright = p[0] === q[0];
                const [x, y] = [(p[0] + q[0]) / 2 * GRID, (p[1] + q[1]) / 2 * GRID];
                target.append(svgEl('text', {x: x + (upright ? 5 : 0), y: y - (upright ? 0 : 5),
                    'text-anchor': upright ? 'start' : 'middle', fill: '#7e22ce', 'font-size': 11,
                    stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke'}, name));
            });
        };

        // The circuit as the text of an SVG file, as large as the circuit.
        const picture = () => {
            const drawing = svgEl('g', {});
            paint(drawing, true);
            const file = svgEl('svg', {xmlns: NS, 'font-family': 'Arial, Helvetica, sans-serif', 'font-size': 12});
            file.append(drawing);
            drawing.querySelectorAll('[data-part]').forEach((g) => g.removeAttribute('data-part'));
            drawing.querySelectorAll('text').forEach((text) => {
                if (!text.textContent) {
                    text.remove();
                } else if (text.hasAttribute('paint-order')) {
                    // Some programs do not know paint-order and would put the white edge over the letters. So it is a text below.
                    const edge = text.cloneNode(true);
                    edge.removeAttribute('paint-order');
                    edge.setAttribute('fill', '#fff');
                    text.before(edge);
                    ['paint-order', 'stroke', 'stroke-width'].forEach((name) => text.removeAttribute(name));
                }
            });
            // Only a picture in the page can be measured.
            file.setAttribute('style', 'position:absolute;visibility:hidden');
            document.body.append(file);
            const box = drawing.getBBox();
            file.remove();
            file.removeAttribute('style');
            const space = GRID / 2;
            const [x, y] = [Math.floor(box.x - space), Math.floor(box.y - space)];
            const [width, height] = [Math.ceil(box.x + box.width + space) - x, Math.ceil(box.y + box.height + space) - y];
            Object.entries({viewBox: `${x} ${y} ${width} ${height}`, width, height}).forEach(([k, v]) => file.setAttribute(k, v));
            file.prepend(svgEl('rect', {x, y, width, height, fill: '#fff'}));
            return new XMLSerializer().serializeToString(file);
        };

        const render = () => {
            layer.replaceChildren();
            paint(layer);
            if (draft && !S.same(draft.a, draft.b)) {
                layer.append(drawWire(S.chooseCorner(circuit, {a: draft.a, b: draft.b}), PICK, '5 4'));
            }
            if (ghost && S.TYPES[tool]) {
                layer.append(drawPart(Object.assign({type: tool, name: '', turn: 0, mirror: false,
                    value: ['IC', 'XS', 'TIMER', 'PWM'].includes(tool) ? S.TYPES[tool].value : ''}, ghost), true));
            }
            if (marquee) {
                const [p, q] = [marquee.from, marquee.to];
                layer.append(svgEl('rect', {x: Math.min(p[0], q[0]) * GRID, y: Math.min(p[1], q[1]) * GRID,
                    width: Math.abs(p[0] - q[0]) * GRID, height: Math.abs(p[1] - q[1]) * GRID, fill: PICK, 'fill-opacity': 0.1,
                    stroke: PICK, 'stroke-dasharray': '4 3'}));
            }
            pictureButton.disabled = !circuit.parts.length && !circuit.wires.length;
            rotateButton.disabled = mirrorButton.disabled = !selected.parts.length;
            copyButton.disabled = !count();
            deleteButton.disabled = cutButton.disabled = !selected.wires.length && selected.parts.every(isGiven);
            if (!options.fixed && !options.readonly) {
                svg.style.cursor = drawingCursor();
            }
            palette.querySelectorAll('[data-tool]').forEach((b) => {
                b.setAttribute('aria-pressed', String(b.dataset.tool === tool));
                b.style.background = b.dataset.tool === tool ? '#dbeafe' : '#fff';
            });
            hint.textContent = hintText();
            hint.hidden = !hint.textContent;
        };

        const field = (labelText, value, onInput, options) => {
            const label = el('label', 'small mb-0', labelText);
            let input;
            if (Array.isArray(options)) {
                input = el('select', 'form-select form-control form-select-sm form-control-sm');
                const add = (list, box) => list.forEach(([key, text]) => {
                    if (Array.isArray(text)) {
                        const group = el('optgroup');
                        group.label = key;
                        add(text, group);
                        box.append(group);
                        return;
                    }
                    const o = el('option', '', text);
                    o.value = key;
                    box.append(o);
                });
                add(options, input);
            } else {
                input = el('input', options === 'check' ? 'd-block' : 'form-control form-control-sm');
                input.type = options === 'check' ? 'checkbox' : 'text';
                input.size = 9;
            }
            if (options === 'check') {
                input.checked = Boolean(value);
            } else {
                input.value = value;
            }
            input.addEventListener('change', () => onInput(options === 'check' ? input.checked : input.value.trim(), input));
            label.append(input);
            return label;
        };

        const button = (text, action, className) => {
            const b = el('button', className || 'btn btn-secondary btn-sm', text);
            b.type = 'button';
            b.addEventListener('click', action);
            return b;
        };

        // The analysis (under '') and the sources (under their names) that are edited as text.
        const asText = new Map();

        // Fields for a source value or an analysis. Changing the kind starts from its first values.
        const formFields = (box, forms, text, title, owner, change) => {
            // A text that was chosen to be edited as text stays so, although it may look like one of the other kinds.
            const [key, values] = asText.get(owner) === text ? ['custom', [text]] : recognise(forms, text);
            const save = (kind, next) => {
                const written = forms[kind].write(next);
                asText.delete(owner);
                if (kind === 'custom') {
                    asText.set(owner, written);
                }
                change(written);
            };
            box.append(field(title, key, (k) => save(k, k === 'custom' ? [text] :
                forms[k].fields.map((f) => (f[2] === 'source' ? sources()[0] || f[1] : f[1]))),
                Object.keys(forms).map((k) => [k, texts['kind' + k]])));
            forms[key].fields.forEach(([name, , kind], i) => {
                const options = kind === 'source' ? sources().map((n) => [n, n]) : kind;
                const input = field(texts[name], values[i] || '', (v) => {
                    const next = values.slice();
                    next[i] = kind || key === 'custom' ? v : S.cleanNumber(v) || values[i];
                    save(key, next);
                }, options);
                if (key === 'custom') {
                    input.querySelector('input').size = 30;
                }
                box.append(input);
            });
        };

        const sources = () => circuit.parts.filter((p) => p.type === 'V' || p.type === 'I').map((p) => p.name);

        // The model and gate of a chip. Where the circuit is fixed, only chips with the same pins can take its place.
        const chipFields = (part) => {
            const {chip, gate, pins} = Logic.find(part.value) || Logic.find(S.TYPES.IC.value);
            const layout = (c) => JSON.stringify([c.ins, c.outs, c.pins]);
            const list = Object.keys(Logic.CHIPS).filter((name) => !options.fixed || layout(Logic.CHIPS[name]) === layout(chip));
            const choose = (value) => {
                const next = Object.assign({}, part, {value});
                // A larger chip near the edge moves onto the board.
                keepInside(next);
                S.change(circuit, part, {value, x: next.x, y: next.y});
                commit();
            };
            const models = list.map((name) => [name, `${name} \u2013 ${Logic.CHIPS[name].about}`]);
            const model = field(texts.chip, chip.name, choose, models);
            // A closed list is as wide as its longest text otherwise.
            model.querySelector('select').style.width = '17em';
            inspector.append(model);
            if (chip.pins.length > 1 && !options.fixed) {
                inspector.append(field(texts.gate, String(gate), (v) => choose(chip.name + (v === '0' ? '' : ` ${Number(v) + 1}`)),
                    chip.pins.map((p, i) => [String(i), String(i + 1)])));
            }
            const sorted = pins.slice().sort((a, b) => a.number - b.number);
            const names = el('span', 'small text-muted align-self-end', `${texts.pins}: ` +
                sorted.map((p) => `${p.number} ${p.name}`).join(' \u00b7 '));
            names.style.maxWidth = '26em';
            inspector.append(names);
        };

        // Moves a part that has become larger onto the board.
        const keepInside = (next) => S.pinsOf(next).forEach(([x, y]) => {
            next.x += Math.max(0, -x) - Math.max(0, x - S.WIDTH);
            next.y += Math.max(0, -y) - Math.max(0, y - S.HEIGHT);
        });

        // The table of the parameters of a model. It stays open while other parts are chosen.
        const parameters = el('div', 'border rounded p-2 mb-2');
        tables++;
        parameters.id = `filter-ngspice-parameters-${tables}`;
        parameters.hidden = true;
        let parametersOpen = false;
        let parametersOf = '';
        const parameterTable = (found, title, content) => {
            const rows = Parameters.rows(found, content, document.documentElement.lang);
            const columns = [['name', texts.partname], ['text', texts.parameter], ['unit', texts.unit],
                ['value', texts.defaultvalue], ['example', texts.example]]
                .filter(([key]) => ['name', 'text', 'value'].includes(key) || rows.some((r) => r[key]));
            const search = el('input', 'form-control form-control-sm mb-2');
            search.type = 'search';
            search.placeholder = texts.parametersearch;
            search.setAttribute('aria-label', texts.parametersearch);
            const table = el('table', 'table table-sm table-striped table-bordered small mb-0');
            table.append(el('caption', 'sr-only visually-hidden', title));
            const head = el('tr');
            columns.forEach(([, name]) => {
                const cell = el('th', '', name);
                cell.scope = 'col';
                head.append(cell);
            });
            const body = el('tbody');
            const lines = rows.map((row) => {
                const line = el('tr');
                columns.forEach(([key]) => {
                    const cell = el(key === 'name' ? 'th' : 'td', '', row[key] || '\u2013');
                    if (key === 'name') {
                        cell.scope = 'row';
                    }
                    if (key === 'text' && row.english) {
                        cell.lang = 'en';
                    }
                    line.append(cell);
                });
                body.append(line);
                return [line, `${row.name} ${row.text}`.toLowerCase()];
            });
            search.addEventListener('input', () => {
                const words = search.value.toLowerCase().split(/\s+/);
                lines.forEach(([line, text]) => {
                    line.hidden = !words.every((w) => text.includes(w));
                });
            });
            const top = el('thead');
            top.append(head);
            table.append(top, body);
            const scroll = el('div', 'filter-ngspice-parameters');
            // The keyboard scrolls it too.
            scroll.tabIndex = 0;
            scroll.setAttribute('role', 'region');
            scroll.setAttribute('aria-label', title);
            scroll.append(table);
            parameters.append(...(rows.length > 12 ? [search] : []), scroll);
            if (rows.some((r) => r.english)) {
                parameters.append(el('p', 'small text-muted mt-1 mb-0', texts.parametersenglish));
            }
        };
        const showParameters = async() => {
            const part = selectedPart();
            const found = parametersOpen && part && !isGiven(part) ? Parameters.find(part) : null;
            const wanted = found ? JSON.stringify([part.type, found]) : '';
            parameters.hidden = !found;
            if (wanted === parametersOf) {
                return;
            }
            parametersOf = wanted;
            if (!found) {
                return;
            }
            const kind = texts[`part${part.type.toLowerCase()}`];
            const title = `${texts.modelparameters}: ${found.title ? `${kind}, ${found.title}` : kind}`;
            parameters.replaceChildren(el('strong', 'd-block small mb-2', title));
            try {
                const content = await Parameters.read(options.folder, found.file);
                // Another part can be chosen while the file comes.
                if (parametersOf === wanted) {
                    parameterTable(found, title, content);
                }
            } catch (error) {
                if (parametersOf === wanted) {
                    parametersOf = '';
                    parameters.append(el('div', 'alert alert-danger small p-2 mb-0', texts.parametersfailed));
                }
                window.console.error(error);
            }
        };
        // A field for model values with the button for the table beside it.
        const withParameters = (part, input) => {
            if (!options.folder || !Parameters.find(part)) {
                return input;
            }
            const box = el('div', 'd-flex align-items-start');
            const info = button('\u24d8', () => {
                parametersOpen = !parametersOpen;
                info.setAttribute('aria-expanded', String(parametersOpen));
                showParameters();
            }, 'btn btn-secondary btn-sm ms-1 ml-1 filter-ngspice-info');
            info.title = texts.modelparameters;
            info.setAttribute('aria-label', texts.modelparameters);
            info.setAttribute('aria-expanded', String(parametersOpen));
            info.setAttribute('aria-controls', parameters.id);
            box.append(input, info);
            return box;
        };

        // One field for each NAME=VALUE pair of a part, and one for more of them. write() gives the new value of the part.
        const pairFields = (part, values, start, own, write) => {
            Object.keys(start).forEach((name) => {
                const input = field(name, values[name], (v) => {
                    const clean = /^\[|^(true|false)$/i.test(v) ? v : S.cleanNumber(v);
                    const next = Object.assign({}, own, {[name]: clean || start[name]});
                    // Only what is different from the first values is kept in the drawing.
                    if (next[name] === start[name]) {
                        delete next[name];
                    }
                    // A text that is not a value stays out: the field shows the old one again.
                    if (Devices.readPairs(Devices.writePairs(next))) {
                        write(next);
                    }
                    commit();
                    showForms();
                });
                input.querySelector('input').size = Math.max(6, Math.min(24, String(values[name]).length));
                inspector.append(input);
            });
            const more = Object.keys(own).filter((k) => !(k in start));
            const others = Devices.writePairs(Object.fromEntries(more.map((k) => [k, own[k]])));
            const box = field(texts.model, others, (v) => {
                const extras = Devices.readPairs(v.replace(/\s*=\s*/g, '='));
                if (extras) {
                    const known = Object.fromEntries(Object.keys(own).filter((k) => k in start).map((k) => [k, own[k]]));
                    write(Object.assign(known, extras));
                }
                commit();
                showForms();
            });
            box.querySelector('input').size = 18;
            box.querySelector('input').placeholder = 'NAME=VALUE';
            inspector.append(withParameters(part, box));
        };

        // The kind of an XSPICE block and its values. Where the circuit is fixed, the kind stays.
        const blockFields = (part) => {
            const {block, values, pins} = S.boxed(part) || Devices.find(S.TYPES.XS.value);
            if (!options.fixed) {
                const names = Object.keys(Devices.BLOCKS);
                const groups = ['analog', 'digital', 'devices', 'lines'].map((g) => [texts['blocks' + g],
                    names.filter((n) => Devices.BLOCKS[n].group === g).map((n) => [n, `${n} \u2013 ${texts['block' + n]}`])]);
                const kind = field(texts.block, block.name, (value) => {
                    const next = Object.assign({}, part, {value});
                    keepInside(next);
                    S.change(circuit, part, {value, x: next.x, y: next.y});
                    commit();
                }, groups);
                kind.querySelector('select').style.width = '17em';
                inspector.append(kind);
            }
            const own = Devices.readPairs(part.value.replace(/^\s*\w+/, '')) || {};
            pairFields(part, values, block.values, own, (next) => {
                part.value = `${block.name} ${Devices.writePairs(next)}`.trim();
            });
            const open = pins.filter((p) => p.optional).map((p) => p.name);
            if (open.length) {
                inspector.append(el('span', 'small text-muted align-self-end', texts.optionalpins.replace('%', open.join(', '))));
            }
        };

        // The model of a transistor: each LEVEL has values of its own. A real part is chosen by its name; where the
        // circuit is fixed, it can only become another real one.
        const levelField = (part) => {
            const list = Devices.levels(part.type);
            const real = Models.find(part.type, part.value);
            if (options.fixed ? !real : !list.length && !Models.list(part.type).length) {
                return;
            }
            const groups = {};
            Models.list(part.type).forEach((p) => {
                groups[p.group] = groups[p.group] || [];
                groups[p.group].push([p.name, `${p.name} \u2013 ${p.about}`]);
            });
            const old = S.split(part);
            const key = real ? real.name : Devices.levelKey(part.type, S.readModel(old.model) || {});
            const choices = options.fixed ? [] : list.map((l) => [l.key, l.name]);
            if (!list.length && !options.fixed) {
                choices.push(['', texts.opampcustom]);
            }
            Object.keys(groups).forEach((g) => choices.push([texts['real' + g.toLowerCase()] || g, groups[g]]));
            inspector.append(field(texts.modeltype, key, (k) => {
                const level = list.find((l) => l.key === k);
                part.value = level ? S.join(part, old.value, level.text) : k || S.TYPES[part.type].value;
                commit();
            }, key || !list.length ? choices : [['', '\u2013']].concat(choices)));
        };

        // The model of an op-amp: one with values of its own, or a real one. Only real ones have supply pins, so where the circuit
        // is fixed, a real one can only become another real one.
        const opampField = (part) => {
            const real = S.realOpamp(part);
            if (options.fixed && !real) {
                return;
            }
            const choices = Opamps.NAMES.map((name) => [name, `${name} \u2013 ${Opamps.find(name).about}`]);
            inspector.append(field(texts.modeltype, real ? real.name : '', (name) => {
                const next = Object.assign({}, part, {value: name || S.TYPES.OPAMP.value});
                keepInside(next);
                S.change(circuit, part, {value: next.value, x: next.x, y: next.y});
                commit();
            }, options.fixed ? choices : [['', texts.opampcustom]].concat(choices)));
            if (real) {
                inspector.append(el('span', 'small text-muted align-self-end', texts.opampsupply));
            }
        };

        // The value of a part that is a single number or name.
        const valueField = (part) => {
            const title = {LABEL: texts.nodename, NPN: texts.gain, PNP: texts.gain, OPAMP: texts.supply,
                ZENER: texts.zenervoltage, E: texts.gainratio, F: texts.gainratio, G: texts.transconductance,
                H: texts.transresistance, B: texts.formula}[part.type] || texts.value;
            const old = S.split(part);
            const input = field(title, ['LABEL', 'B'].includes(part.type) ? part.value : old.value, (v) => {
                if (part.type === 'B') {
                    // Without V= or I= it is a voltage.
                    part.value = /^[vi]\s*=/i.test(v) ? v : `V=${v}`;
                    commit();
                    return;
                }
                const clean = v.replace(/\|/g, ' ').trim();
                part.value = part.type === 'LABEL' ? clean : S.join(part, S.cleanNumber(clean), old.model);
                commit();
            });
            if (part.type === 'B') {
                input.querySelector('input').size = 30;
            }
            inspector.append(input);
        };

        // The extra lines. This box is made once, so that it keeps its size, its place and where it was scrolled to.
        const extra = el('div', 'filter-ngspice-extra');
        const area = el('textarea', 'form-control form-control-sm');
        areas++;
        area.id = `filter-ngspice-extra-${areas}`;
        area.spellcheck = false;
        area.placeholder = '.meas tran vmax MAX v(out)\nplot v(in)-v(out)';
        const areaLabel = el('label', 'small mb-0', texts.commands);
        areaLabel.htmlFor = area.id;
        const code = Highlight.attach(area, false);
        extra.append(areaLabel, code.root);
        if (!options.page) {
            extra.append(el('span', 'small text-muted d-block', texts.commandsungraded));
        }
        // It grows while typing: growing afterwards would move the Run button away from under the mouse.
        const grow = () => {
            area.rows = Math.max(2, Math.min(12, area.value.split('\n').length));
        };
        let shown = null;
        // Only after a change of the lines: what the person is typing stays when something else changes.
        const showCommands = () => {
            const text = circuit.commands.join('\n');
            if (text !== shown) {
                shown = text;
                if (area.value !== text) {
                    area.value = text;
                }
                grow();
                code.update();
            }
        };
        area.addEventListener('input', grow);
        area.addEventListener('change', () => {
            circuit.commands = area.value.split(/\r?\n/).map((c) => c.trim()).filter((c) => c).slice(0, 50);
            shown = null;
            commit();
        });

        // VBIC and HICUM do not know the current gain BF.
        const hasOwnGain = (part) => ['NPN', 'PNP'].includes(part.type) &&
            Devices.levelOf(S.readModel(S.split(part).model) || {}) > 1;

        // eslint-disable-next-line complexity
        const showForms = () => {
            inspector.replaceChildren();
            const part = selectedPart();
            if (count() > 1) {
                inspector.append(el('span', 'small', texts.selectedcount.replace('%', count())));
            }
            if (part && isGiven(part)) {
                inspector.append(el('span', 'small', texts.givenpart.replace('%', part.name === '-' ? part.value : part.name)));
            } else if (part) {
                if (S.TYPES[part.type].prefix && options.fixed) {
                    inspector.append(el('strong', 'align-self-center', part.name));
                } else if (S.TYPES[part.type].prefix) {
                    inspector.append(field(texts.partname, part.name, (v, input) => {
                        const ok = new RegExp(`^${S.TYPES[part.type].prefix}\\w*$`, 'i').test(v) &&
                            !circuit.parts.some((p) => p !== part && p.name.toUpperCase() === v.toUpperCase());
                        if (!ok) {
                            input.value = part.name;
                            return;
                        }
                        const words = circuit.analysis.split(/\s+/);
                        const old = part.name.toUpperCase();
                        circuit.analysis = words.map((w, i) => (i && w.toUpperCase() === old ? v : w)).join(' ');
                        part.name = v;
                        commit();
                    }));
                }
                if (part.type === 'V' || part.type === 'I') {
                    formFields(inspector, SOURCES, part.value, texts.shape, part.name, (v) => {
                        part.value = v;
                        commit();
                    });
                } else if (part.type === 'IC') {
                    chipFields(part);
                } else if (part.type === 'XS') {
                    blockFields(part);
                } else if (part.type in Devices.VALUES) {
                    const own = Devices.readPairs(part.value, true) || {};
                    const start = Devices.VALUES[part.type];
                    pairFields(part, Object.assign({}, start, own), start, own, (next) => {
                        part.value = Devices.writePairs(next);
                    });
                } else if (part.type === 'TIMER' || part.type === 'PWM') {
                    // The two controllers have other functions at most pins, so a fixed circuit keeps its own.
                    if (part.type === 'PWM' && !options.fixed) {
                        inspector.append(field(texts.modeltype, part.value, (v) => {
                            part.value = v;
                            commit();
                        }, Opamps.CONTROLLERS.map((name) => [name, name])));
                    }
                    const sorted = (S.boxed(part) || {pins: []}).pins.slice().sort((a, b) => a.number - b.number);
                    inspector.append(el('span', 'small text-muted align-self-end', `${texts.pins}: ` +
                        sorted.map((p) => `${p.number} ${p.name}`).join(' \u00b7 ')));
                } else if (part.type === 'OPAMP') {
                    opampField(part);
                    if (!S.realOpamp(part)) {
                        valueField(part);
                    }
                } else if (S.TYPES[part.type].value && !S.onlyModel(part.type) && !hasOwnGain(part) &&
                        !(options.fixed && part.type === 'LABEL')) {
                    valueField(part);
                }
                const circuitModel = S.realOpamp(part) || (Models.find(part.type, part.value) || {}).lines;
                const info = circuitModel ? null : S.MODELS[part.type];
                levelField(part);
                if (info) {
                    const old = S.split(part);
                    const label = field(texts.model, old.model || info.preset, (v) => {
                        part.value = S.join(part, old.value, v);
                        commit();
                    });
                    const input = label.querySelector('input');
                    input.size = 34;
                    input.placeholder = info.example;
                    label.append(el('span', 'text-muted d-block', texts.modelexample.replace('%', info.example)));
                    inspector.append(withParameters(part, label));
                }
            }
            showParameters();
            analysis.replaceChildren();
            formFields(analysis, ANALYSES, circuit.analysis, texts.analysis, '', (v) => {
                circuit.analysis = v;
                commit();
            });
            showCommands();
        };

        const refresh = () => {
            render();
            showForms();
        };

        const changed = (first) => {
            undo.disabled = at === 0;
            redo.disabled = at === history.length - 1;
            refresh();
            onChange(history[at], first === true);
        };

        const commit = () => {
            S.tidy(circuit);
            pick(selected.parts.filter((p) => circuit.parts.includes(p)), selected.wires.filter((w) => circuit.wires.includes(w)));
            const text = S.serialize(circuit);
            if (text !== history[at]) {
                history = history.slice(0, at + 1).concat(text);
                at++;
            }
            changed();
        };

        const go = (n) => {
            if (n >= 0 && n < history.length) {
                at = n;
                circuit = S.parse(history[at]);
                draft = drag = marquee = null;
                pick();
                changed();
            }
        };

        const inBoard = (part) => S.pinsOf(part).every(([x, y]) => x >= 0 && y >= 0 && x <= S.WIDTH && y <= S.HEIGHT);

        const alter = (values) => {
            const part = selectedPart();
            if (part && inBoard(Object.assign({}, part, values))) {
                S.change(circuit, part, values);
                commit();
            }
        };
        // Turns or mirrors a group around its middle.
        const turnGroup = (map, orient, swap) => {
            const {parts, wires} = selected;
            const [l, t, r, b] = bounds(parts, wires);
            const [cx, cy] = [Math.round((l + r) / 2), Math.round((t + b) / 2)];
            const move = ([x, y]) => map(x - cx, y - cy).map((v, i) => v + [cx, cy][i]);
            const corners = [move([l, t]), move([r, b])];
            const box = [0, 1].map((i) => Math.min(corners[0][i], corners[1][i]))
                .concat([0, 1].map((i) => Math.max(corners[0][i], corners[1][i])));
            const [dx, dy] = fit(box, 0, 0);
            if (box[3] - box[1] <= S.HEIGHT && box[2] - box[0] <= S.WIDTH) {
                transform(circuit, parts, wires, (p) => move(p).map((v, i) => v + [dx, dy][i]), orient, swap);
                commit();
            }
        };
        const rotate = () => {
            if (selectedPart()) {
                alter({turn: (selectedPart().turn + 1) % 4});
            } else if (selected.parts.length) {
                turnGroup((x, y) => [-y, x], (p) => ({turn: (p.turn + 1) % 4}), true);
            }
        };
        const mirror = () => {
            if (selectedPart()) {
                alter({mirror: !selectedPart().mirror});
            } else if (selected.parts.length) {
                turnGroup((x, y) => [-x, y], (p) => ({turn: (4 - p.turn) % 4, mirror: !p.mirror}), false);
            }
        };
        const nudge = (x, y) => {
            const [dx, dy] = fit(bounds(selected.parts, selected.wires), x, y);
            if (dx || dy) {
                transform(circuit, selected.parts, selected.wires, (p) => [p[0] + dx, p[1] + dy]);
                commit();
            }
        };
        const remove = () => {
            selected.parts.forEach((part) => {
                if (!isGiven(part)) {
                    circuit.parts = circuit.parts.filter((p) => p !== part);
                }
            });
            circuit.wires = circuit.wires.filter((w) => !selected.wires.includes(w));
            pick();
            commit();
        };
        const selectAll = () => {
            tool = 'select';
            draft = ghost = null;
            pick(circuit.parts.slice(), circuit.wires.slice());
            refresh();
        };

        const copy = () => {
            if (!count()) {
                return;
            }
            memory = S.serialize({parts: selected.parts, wires: selected.wires, analysis: ''}).trim();
            pasted = {text: memory, count: 0};
            if (options.share) {
                try {
                    localStorage.setItem(CLIPBOARD, memory);
                } catch (e) {
                    // Without storage the copy works in this page and through the clipboard of the computer.
                }
                copyText(memory, root);
            }
        };
        const cut = () => {
            copy();
            remove();
        };

        // True when a group at this step would touch or cover something that is already there.
        const collides = (parts, wires, dx, dy) => {
            const at = (p) => [p[0] + dx, p[1] + dy];
            const movedParts = parts.map((p) => Object.assign({}, p, {x: p.x + dx, y: p.y + dy}));
            const movedWires = wires.map((w) => ({a: at(w.a), b: at(w.b), first: w.first}));
            const ends = (ps, ws) => [].concat(...ps.map(S.pinsOf), ...ws.map((w) => [w.a, w.b]));
            const touches = (points, ps, ws) => points.some((p) => ws.some((w) => S.wireDistance(w, p) < 0.01) ||
                ps.some((q) => S.pinsOf(q).some((pin) => S.same(pin, p))));
            const overlap = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
            return touches(ends(movedParts, movedWires), circuit.parts, circuit.wires) ||
                touches(ends(circuit.parts, circuit.wires), movedParts, movedWires) ||
                movedParts.some((p) => circuit.parts.some((q) => overlap(S.boxOf(p), S.boxOf(q))));
        };

        const say = (text) => {
            notice = text;
            refresh();
        };

        // Adds a copied drawing: near the mouse, or a little beside the original.
        const insert = (text, atMouse) => {
            const drawing = readDrawing(text);
            if (!drawing) {
                say(texts.nothingtopaste);
                return;
            }
            const parts = drawing.parts.filter((p) => canAdd(p.type));
            const skipped = drawing.parts.length - parts.length;
            const wires = drawing.wires;
            if (!parts.length && drawing.parts.length) {
                say(texts.pasteskipped.replace('%', skipped));
                return;
            }
            if (!circuit.parts.length && drawing.hasAnalysis) {
                circuit.analysis = drawing.analysis;
                circuit.commands = drawing.commands;
            }
            pasted = {text, count: pasted.text === text ? pasted.count + 1 : 1};
            const box = bounds(parts, wires);
            const empty = !circuit.parts.length && !circuit.wires.length;
            let wanted = [2 * pasted.count, 2 * pasted.count];
            if (empty) {
                wanted = [0, 0];
            } else if (atMouse && pointer) {
                wanted = [pointer[0] - Math.round((box[0] + box[2]) / 2), pointer[1] - Math.round((box[1] + box[3]) / 2)];
            }
            const goal = fit(box, ...wanted);
            // The nearest place where the copy does not connect to anything by accident.
            let best = null;
            for (let dx = -box[0]; dx <= S.WIDTH - box[2]; dx++) {
                for (let dy = -box[1]; dy <= S.HEIGHT - box[3]; dy++) {
                    const far = Math.hypot(dx - goal[0], dy - goal[1]);
                    if ((!best || far < best.far) && !collides(parts, wires, dx, dy)) {
                        best = {far, dx, dy};
                    }
                }
            }
            const [dx, dy] = best ? [best.dx, best.dy] : goal;
            parts.forEach((p) => {
                p.x += dx;
                p.y += dy;
                const good = S.TYPES[p.type].prefix && new RegExp(`^${S.TYPES[p.type].prefix}\\w*$`, 'i').test(p.name);
                if (!good || circuit.parts.some((q) => q.name.toUpperCase() === p.name.toUpperCase())) {
                    p.name = S.freeName(circuit, p.type);
                }
                circuit.parts.push(p);
            });
            wires.forEach((w) => {
                w.a = [w.a[0] + dx, w.a[1] + dy];
                w.b = [w.b[0] + dx, w.b[1] + dy];
                circuit.wires.push(w);
            });
            tool = 'select';
            draft = ghost = null;
            pick(parts, wires);
            notice = skipped ? texts.pasteskipped.replace('%', skipped) : '';
            commit();
        };

        const stored = () => {
            try {
                return options.share && localStorage.getItem(CLIPBOARD) || memory;
            } catch (e) {
                return memory;
            }
        };
        const paste = async() => {
            let text = stored();
            if (!text && options.share) {
                try {
                    text = await navigator.clipboard.readText();
                } catch (e) {
                    text = '';
                }
            }
            insert(text, false);
        };

        // What is wrong with the extra lines, as texts. Only dot commands where parts are limited: a line such as
        // "R9 out 0 1k" would add a part.
        const commandProblems = () => circuit.commands.map((c) => {
            const word = c.split(/\s+/)[0].toLowerCase();
            const limited = options.fixed || !options.page;
            let key = limited && !/^([.*+]|plot$)/.test(word) ? 'commanddot' : '';
            if (/^\.(op|tran|ac|dc|noise|tf|pz|disto|sens|sp)$/.test(word)) {
                key = 'commandanalysis';
            } else if (/^\.(end|control|endc|include|inc|lib|endl|title)$/.test(word)) {
                key = 'commandforbidden';
            }
            return key ? texts[key].replace('%', () => c) : '';
        }).filter((t) => t);

        const setTool = (name) => {
            tool = name;
            panMode = false;
            setView(view.x, view.y, view.w);
            draft = ghost = null;
            if (name !== 'select') {
                pick();
            }
            refresh();
        };

        const locate = (e) => {
            const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
            const exact = [p.x / GRID, p.y / GRID];
            const clamp = (v, max) => Math.max(0, Math.min(max, Math.round(v)));
            return {exact, grid: [clamp(exact[0], S.WIDTH), clamp(exact[1], S.HEIGHT)]};
        };

        const endNear = (exact, reach) => [].concat(...circuit.parts.map(S.pinsOf), ...circuit.wires.map((w) => [w.a, w.b]))
            .find((p) => Math.hypot(p[0] - exact[0], p[1] - exact[1]) < reach);
        const partNear = ([x, y]) => circuit.parts.slice().reverse().find((p) => {
            const [l, t, r, b] = S.boxOf(p);
            return x >= l && x <= r && y >= t && y <= b;
        });
        const wireNear = (exact) => circuit.wires.find((w) => S.wireDistance(w, exact) < 0.4);

        const endWire = (p, stop) => {
            const from = draft.a;
            if (S.same(from, p)) {
                draft = null;
                render();
                return;
            }
            const joined = endNear(p, 0.1) || wireNear(p);
            circuit.wires.push(S.chooseCorner(circuit, {a: from, b: p}));
            draft = stop || joined ? null : {a: p, b: p, moved: false};
            commit();
        };

        // Moving and zooming the view comes first: while it runs, the listeners for drawing do not see the pointer.
        const pinch = () => {
            const [p, q] = Array.from(touches.values());
            return {middle: [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], size: Math.hypot(p[0] - q[0], p[1] - q[1]) || 1};
        };
        svg.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'touch') {
                touches.set(e.pointerId, [e.clientX, e.clientY]);
            }
            const still = options.readonly || options.fixed && !partNear(place(e.clientX, e.clientY).map((v) => v / GRID));
            if (touches.size === 2) {
                // The second finger ends what the first one began.
                if (drag && drag.moved) {
                    circuit = S.parse(history[at]);
                    pick();
                }
                draft = drag = marquee = null;
                refresh();
                hold = {pinch: pinch()};
            } else if (zoomed() && (e.button === 1 || !e.button && (space || panMode || still))) {
                hold = {from: [e.clientX, e.clientY], view, scale: svg.getScreenCTM().a};
                svg.style.cursor = 'grabbing';
                if (options.fixed) {
                    pick();
                    refresh();
                }
            } else {
                return;
            }
            e.preventDefault();
            e.stopImmediatePropagation();
            svg.setPointerCapture(e.pointerId);
        });
        svg.addEventListener('pointermove', (e) => {
            if (touches.has(e.pointerId)) {
                touches.set(e.pointerId, [e.clientX, e.clientY]);
            }
            if (!hold) {
                return;
            }
            e.stopImmediatePropagation();
            if (hold.pinch && touches.size === 2) {
                const next = pinch();
                const [p, q] = [place(...hold.pinch.middle), place(...next.middle)];
                setView(view.x + p[0] - q[0], view.y + p[1] - q[1], view.w);
                zoomAt(next.size / hold.pinch.size, place(...next.middle));
                hold.pinch = next;
            } else if (hold.from) {
                setView(hold.view.x - (e.clientX - hold.from[0]) / hold.scale,
                    hold.view.y - (e.clientY - hold.from[1]) / hold.scale, view.w);
                svg.style.cursor = 'grabbing';
            }
        });
        const release = (e) => {
            touches.delete(e.pointerId);
            if (hold) {
                e.stopImmediatePropagation();
                // After a pinch the finger that stays does nothing until it is lifted too.
                hold = touches.size ? {} : null;
                setView(view.x, view.y, view.w);
            }
        };
        svg.addEventListener('pointerup', release);
        svg.addEventListener('pointercancel', release);
        svg.addEventListener('wheel', (e) => {
            if (e.ctrlKey || e.metaKey) {
                e.preventDefault();
                zoomAt(Math.exp(-Math.max(-25, Math.min(25, e.deltaY)) * 0.01), place(e.clientX, e.clientY));
            }
        }, {passive: false});
        svg.addEventListener('keyup', (e) => {
            space = space && e.key !== ' ';
        });
        svg.addEventListener('blur', () => {
            space = false;
        });

        // eslint-disable-next-line complexity
        svg.addEventListener('pointerdown', (e) => {
            if (e.button || options.readonly) {
                return;
            }
            if (options.fixed) {
                const part = partNear(locate(e).exact);
                pick(part ? [part] : []);
                refresh();
                return;
            }
            e.preventDefault();
            svg.focus({preventScroll: true});
            svg.setPointerCapture(e.pointerId);
            notice = '';
            const {exact, grid} = locate(e);
            if (S.TYPES[tool]) {
                const part = {type: tool, name: S.freeName(circuit, tool), x: grid[0], y: grid[1], turn: 0, mirror: false,
                    value: S.TYPES[tool].value};
                S.pinsOf(part).forEach(([x, y]) => {
                    part.x += Math.max(0, -x) - Math.max(0, x - S.WIDTH);
                    part.y += Math.max(0, -y) - Math.max(0, y - S.HEIGHT);
                });
                circuit.parts.push(part);
                pick([part]);
                tool = 'select';
                ghost = null;
                commit();
                return;
            }
            if (draft) {
                endWire(endNear(exact, 0.6) || grid, false);
                return;
            }
            const end = e.shiftKey ? null : endNear(exact, 0.5);
            if (tool === 'wire' || end) {
                pick();
                const p = end || grid;
                draft = {a: p, b: p, moved: false};
                refresh();
                return;
            }
            const part = partNear(exact);
            const wire = part ? null : wireNear(exact);
            const hit = part || wire;
            const inGroup = selected.parts.includes(hit) || selected.wires.includes(hit);
            if (e.shiftKey && hit) {
                // Adds to the selection, or takes away from it.
                const toggle = (list, item) => (list.includes(item) ? list.filter((x) => x !== item) : list.concat(item || []));
                pick(toggle(selected.parts, part), toggle(selected.wires, wire));
            } else if (hit) {
                const group = inGroup && count() > 1;
                if (!group) {
                    pick(part ? [part] : [], wire ? [wire] : []);
                }
                if (part || group) {
                    drag = {parts: selected.parts.map((p) => circuit.parts.indexOf(p)),
                        wires: selected.wires.map((w) => circuit.wires.indexOf(w)),
                        from: grid, before: S.serialize(circuit), moved: false, only: group ? [part, wire] : null};
                }
            } else {
                marquee = {from: exact, to: exact, parts: e.shiftKey ? selected.parts : [],
                    wires: e.shiftKey ? selected.wires : []};
                pick(marquee.parts, marquee.wires);
            }
            refresh();
        });

        svg.addEventListener('pointermove', (e) => {
            if (options.readonly) {
                return;
            }
            if (options.fixed) {
                const free = zoomed() ? 'grab' : 'default';
                svg.style.cursor = partNear(locate(e).exact) ? 'pointer' : free;
                return;
            }
            const {exact, grid} = locate(e);
            pointer = grid;
            if (S.TYPES[tool]) {
                ghost = {x: grid[0], y: grid[1]};
                render();
            } else if (draft) {
                draft.b = endNear(exact, 0.6) || grid;
                draft.moved = draft.moved || (e.buttons === 1 && !S.same(draft.a, draft.b));
                render();
            } else if (drag) {
                const [dx, dy] = [grid[0] - drag.from[0], grid[1] - drag.from[1]];
                if (!dx && !dy && !drag.moved) {
                    return;
                }
                drag.moved = true;
                const next = S.parse(drag.before);
                const [parts, wires] = [drag.parts.map((i) => next.parts[i]), drag.wires.map((i) => next.wires[i])];
                const [x, y] = fit(bounds(parts, wires), dx, dy);
                transform(next, parts, wires, (p) => [p[0] + x, p[1] + y]);
                circuit = next;
                pick(parts, wires);
                render();
            } else if (marquee) {
                marquee.to = exact;
                const [l, r] = [marquee.from[0], exact[0]].sort((a, b) => a - b);
                const [t, b] = [marquee.from[1], exact[1]].sort((a, b) => a - b);
                const inside = ([x, y]) => x >= l && x <= r && y >= t && y <= b;
                const more = (list, found) => list.concat(found.filter((x) => !list.includes(x)));
                pick(more(marquee.parts, circuit.parts.filter((p) => {
                    const box = S.boxOf(p);
                    return inside([box[0], box[1]]) && inside([box[2], box[3]]);
                })), more(marquee.wires, circuit.wires.filter((w) => S.wirePath(w).every(inside))));
                render();
            }
        });

        svg.addEventListener('pointerup', () => {
            if (draft && draft.moved) {
                endWire(draft.b, true);
            } else if (drag && drag.moved) {
                drag = null;
                commit();
            } else if (drag && drag.only) {
                // A click without a move leaves only that item of the group.
                pick(drag.only[0] ? [drag.only[0]] : [], drag.only[1] ? [drag.only[1]] : []);
                refresh();
            } else if (marquee) {
                marquee = null;
                refresh();
            }
            drag = null;
        });
        svg.addEventListener('pointercancel', () => {
            draft = marquee = null;
            if (drag) {
                circuit = S.parse(history[at]);
                drag = null;
                pick();
            }
            refresh();
        });
        svg.addEventListener('pointerleave', () => {
            pointer = null;
            if (ghost) {
                ghost = null;
                render();
            }
        });
        svg.addEventListener('dblclick', () => {
            draft = null;
            render();
            const input = inspector.querySelectorAll('input')[options.fixed ? 0 : 1];
            if (input) {
                input.select();
            }
        });

        let waiting = 0;
        document.addEventListener('paste', (e) => {
            if (options.share && !options.fixed && document.activeElement === svg) {
                e.preventDefault();
                clearTimeout(waiting);
                insert(e.clipboardData.getData('text/plain') || stored(), true);
            }
        });

        // eslint-disable-next-line complexity
        svg.addEventListener('keydown', (e) => {
            const key = e.key.toLowerCase();
            const arrows = {arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1]};
            let used = true;
            if (notice) {
                notice = '';
                render();
            }
            if ((e.ctrlKey || e.metaKey) && (key === 'z' || key === 'y')) {
                go(at + (key === 'y' || e.shiftKey ? 1 : -1));
            } else if (!e.ctrlKey && !e.metaKey && !e.altKey && ['+', '=', '-', '0', ' '].includes(key)) {
                ({'+': () => zoomAt(1.25), '=': () => zoomAt(1.25), '-': () => zoomAt(0.8), '0': whole, ' ': () => {
                    space = true;
                }})[key]();
            } else if (options.fixed) {
                used = false;
            } else if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && 'acx'.includes(key)) {
                ({a: selectAll, c: copy, x: cut})[key]();
            } else if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && key === 'v') {
                // Boards that share wait for the paste event, which brings the clipboard of the computer.
                used = !options.share;
                if (used) {
                    insert(memory, true);
                } else {
                    clearTimeout(waiting);
                    waiting = setTimeout(() => insert(stored(), true), 300);
                }
            } else if (e.ctrlKey || e.metaKey || e.altKey) {
                used = false;
            } else if (key === 'escape') {
                setTool('select');
            } else if (key === 'w') {
                setTool('wire');
            } else if (count() && (key === 'delete' || key === 'backspace')) {
                remove();
            } else if (selected.parts.length && key === 'r') {
                rotate();
            } else if (selected.parts.length && key === 'm') {
                mirror();
            } else if (selected.parts.length && arrows[key]) {
                nudge(...arrows[key]);
            } else {
                used = false;
            }
            if (used) {
                e.preventDefault();
            }
        });

        const toolButton = (name, text, icon) => {
            const b = button(icon ? '' : text, () => setTool(tool === name ? 'select' : name), 'btn btn-sm border p-1');
            b.dataset.tool = name;
            b.title = text;
            b.style.color = INK;
            if (icon) {
                b.setAttribute('aria-label', text);
                const i = svgEl('svg', {viewBox: name === 'CPL' ? '-72 -49 144 98' : '-62 -42 124 84',
                    width: 46, height: 31, 'aria-hidden': 'true'});
                const g = symbol({type: name, value: ''}, INK);
                g.setAttribute('stroke-width', 3);
                if (name === 'GND' || name === 'LABEL') {
                    g.setAttribute('transform', 'scale(1.6) translate(0 -8)');
                }
                i.append(g);
                if (name === 'LABEL') {
                    i.append(svgEl('text', {x: 12, y: -12, 'font-size': 28, fill: INK}, 'A'));
                }
                b.append(i);
            }
            return b;
        };
        if (!options.fixed) {
            palette.append(toolButton('select', texts.select), toolButton('wire', texts.wire));
            const partButton = (type) => toolButton(type, texts['part' + type.toLowerCase()], true);
            PALETTE.filter(canAdd).forEach((type) => palette.append(partButton(type)));
            const groups = MORE.map((g) => g.filter(canAdd)).filter((g) => g.length);
            const total = [].concat(...groups).length;
            if (total && total <= 6) {
                // A question that allows only a few of them.
                [].concat(...groups).forEach((type) => palette.append(partButton(type)));
            } else if (total) {
                const box = el('div', 'flex-wrap w-100');
                box.style.gap = '4px 16px';
                groups.forEach((g) => {
                    const group = el('div', 'd-flex flex-wrap');
                    group.style.gap = '4px';
                    group.append(...g.map(partButton));
                    box.append(group);
                });
                const more = button(texts.moreparts, () => {
                    const open = box.style.display === 'none';
                    box.style.display = open ? 'flex' : 'none';
                    more.setAttribute('aria-expanded', String(open));
                    more.textContent = open ? texts.fewerparts : texts.moreparts;
                }, 'btn btn-sm border p-1 px-2');
                more.style.color = INK;
                more.style.background = '#fff';
                more.setAttribute('aria-expanded', 'false');
                box.style.display = 'none';
                palette.append(more, box);
            }
        }
        const undo = button(texts.undo, () => go(at - 1));
        const redo = button(texts.redo, () => go(at + 1));
        // The keys work on the board after a mouse click on a button. Moodle gives the focus back to a clicked button, so wait.
        const focusBoard = (e) => {
            if (e.detail) {
                setTimeout(() => svg.focus({preventScroll: true}), 0);
            }
        };
        palette.addEventListener('click', focusBoard);
        const rotateButton = button(texts.rotate, rotate);
        const mirrorButton = button(texts.mirror, mirror);
        const deleteButton = button(texts.delete, remove, 'btn btn-outline-danger btn-sm');
        const cutButton = button(texts.cut, cut);
        const pictureButton = button(texts.downloadcircuit, () => Csv.download(picture(), 'ngspice-circuit.svg', 'image/svg+xml'));
        const copyButton = button(texts.copy, copy);
        const pasteButton = button(texts.paste, paste);
        const editRow = el('div', 'd-flex flex-wrap');
        editRow.style.gap = '4px';
        editRow.setAttribute('role', 'group');
        editRow.setAttribute('aria-label', texts.edit);
        editRow.append(undo, redo);
        if (!options.fixed) {
            editRow.append(rotateButton, mirrorButton, deleteButton, cutButton, copyButton, pasteButton);
        }
        const zoomRow = el('div', 'd-flex flex-wrap');
        zoomRow.style.gap = '4px';
        zoomRow.setAttribute('role', 'group');
        zoomRow.setAttribute('aria-label', texts.zoom);
        const zoomOutButton = button('\u2212', () => zoomAt(0.8));
        const wholeButton = button('100%', whole);
        const zoomInButton = button('+', () => zoomAt(1.25));
        const fitButton = button(texts.zoomfit, fitCircuit);
        const moveButton = button(texts.moveview, () => {
            const on = !panMode;
            if (!options.readonly) {
                setTool('select');
            }
            panMode = on;
            setView(view.x, view.y, view.w);
        });
        [[zoomOutButton, texts.zoomout], [wholeButton, texts.zoomwhole], [zoomInButton, texts.zoomin]].forEach(([b, title]) => {
            b.title = title;
            b.setAttribute('aria-label', title);
        });
        wholeButton.style.minWidth = '4em';
        zoomRow.append(zoomOutButton, wholeButton, zoomInButton, fitButton);
        if (options.readonly) {
            svg.removeAttribute('tabindex');
            svg.setAttribute('role', 'img');
            zoomRow.classList.add('my-2');
            root.append(svg, zoomRow);
        } else {
            if (!options.fixed) {
                zoomRow.append(moveButton);
            }
            // Below the board: editing first, then the zoom.
            const tools = el('div', 'd-flex flex-wrap my-2');
            tools.style.gap = '4px 16px';
            tools.append(editRow, zoomRow);
            const help = el('div', 'alert alert-info small p-2 mb-2', texts.hint);
            help.hidden = true;
            if (!options.fixed) {
                boards++;
                help.id = `filter-ngspice-help-${boards}`;
                const helpButton = button(texts.help, () => {
                    help.hidden = !help.hidden;
                    helpButton.setAttribute('aria-expanded', String(!help.hidden));
                });
                helpButton.setAttribute('aria-expanded', 'false');
                helpButton.setAttribute('aria-controls', help.id);
                tools.append(helpButton);
            }
            tools.addEventListener('click', focusBoard);
            // The fields change with the selection and the analysis. The extra lines are beside them, so that they stay in place.
            const fields = el('div', 'filter-ngspice-fields');
            fields.append(hint, inspector, analysis);
            const settings = el('div', 'filter-ngspice-settings');
            settings.append(fields, extra);
            root.append(palette, svg, tools, help, settings, parameters);
        }
        // Enter in a field must not send the quiz or the form around the board.
        root.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
                e.preventDefault();
                e.target.blur();
            }
        });

        changed(true);
        whole();
        return {
            root,
            palette,
            board: svg,
            pictureButton,
            circuit: () => circuit,
            commandProblems,
            text: () => history[at],
            reset: () => {
                asText.clear();
                circuit = S.parse(original);
                draft = drag = marquee = null;
                pick();
                commit();
            },
        };
    };

    return {create, copyText};
});

})(defineAs("filter_ngspice/editor"));
(function(define) {
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Colours a SPICE netlist while it is edited.
 *
 * @module     filter_ngspice/highlight
 * @copyright  2026 Adriano Ruseler
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define([], function() {
    // What the words after the name of a part are, by the first letter of the name: n node, p other part, m model.
    const PARTS = {r: 'nn', c: 'nn', l: 'nn', v: 'nn', i: 'nn', b: 'nn', e: 'nnnn', g: 'nnnn', f: 'nnp', h: 'nnp', k: 'pp',
        d: 'nnm', q: 'nnnm', j: 'nnnm', z: 'nnnm', m: 'nnnnm', s: 'nnnnm', w: 'nnpm', t: 'nnnn', o: 'nnnnm', u: 'nnnm',
        y: 'nnnnm', p: 'nnnnnnm'};
    // The same for the words after a dot command.
    const COMMANDS = {'.model': 'mk', '.subckt': 'm' + 'n'.repeat(99), '.ends': 'm', '.global': 'n'.repeat(99), '.dc': 'p'};
    const ROLES = {n: 'node', p: 'part', m: 'model', k: 'keyword'};
    const KEYWORDS = /^(ac|dc|tran|op|noise|disto|sp|dec|oct|lin|uic|off|params|poly|table|value|vol|cur|vs)$/i;
    // In a source such as "E1 out 0 POLY(1) ..." these end the nodes.
    const NOT_NODES = /^(params:?|poly|table|value|vol|cur|laplace|freq)$/i;
    // Digital parts of PSpice, as in libraries for 74xx: "U1 NAND(2) DPWR DGND a b y timing io".
    const DIGITAL = new RegExp('^((inv|and|nand|n?x?or|nxor|buf)(3?a|3)?|aoi?|oai?|jkff|dff|srff|dltch|dlyline|pullup|pulldn|' +
        'logicexp|pindly)(\\(|$)', 'i');
    const PROBE = /^((?:v|vm|vp|vr|vi|vdb|i)\()([^()]*)(?=\))/i;
    const NUMBER = /^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?[a-z\u00b5\u03bc\u03a9%]*(?![\w.])/i;
    const WORD = /^[\w.$@#:!~]+/;

    // Where the comment of a line begins, by the rules of ngspice: ";", "//", or "$" after a space or comma. $D_HI, $G_DPWR and
    // the like are nodes of digital PSpice parts.
    const commentAt = (line) => {
        if (/^\s*[*#$]/.test(line)) {
            return 0;
        }
        let quoted = false;
        for (let i = 0; i < line.length; i++) {
            quoted = line[i] === '"' ? !quoted : quoted;
            if (!quoted && (line[i] === ';' || line.startsWith('//', i) || line[i] === '$' && /[\s,]/.test(line[i - 1]) &&
                    !/^\$(?:d_(?:hi|lo|x|nc)|g_\w+)\b/i.test(line.slice(i)))) {
                return i;
            }
        }
        return line.length;
    };

    // The words of a part before its parameters, also those on the "+" lines below it.
    const wordsFrom = (lines, at) => {
        let text = lines[at].slice(0, commentAt(lines[at]));
        for (let i = at + 1; i < lines.length; i++) {
            const code = lines[i].slice(0, commentAt(lines[i]));
            if (/^\s*\+/.test(code)) {
                text += ' ' + code.replace('+', '');
            } else if (code.trim()) {
                break;
            }
        }
        const words = text.trim().replace(/\s*=\s*/g, '=').split(/\s+/);
        const end = words.findIndex((word) => /[=]|^params:?$/i.test(word));
        return end < 0 ? words : words.slice(0, end);
    };

    const rolesOf = (first, lines, at) => {
        const letter = first[0].toLowerCase();
        if (letter === '.') {
            return COMMANDS[first.toLowerCase()] || '';
        }
        if (letter === 'x') {
            // A subcircuit has any number of nodes; its name is the last word.
            return 'n'.repeat(Math.max(0, wordsFrom(lines, at).length - 2)) + 'm';
        }
        if (letter === 'a') {
            // An XSPICE part: "A1 [in1 in2] out model".
            const words = wordsFrom(lines, at).join(' ').split(/[\s[\]]+/).filter((word) => word);
            return 'n'.repeat(Math.max(0, words.length - 2)) + 'm';
        }
        if (letter === 'u' && DIGITAL.test(wordsFrom(lines, at)[1] || '')) {
            return 'k';
        }
        if (letter === 'q') {
            // The fourth node, the substrate, can be left out. What follows the model is a number or OFF.
            const fifth = wordsFrom(lines, at)[5];
            return fifth && !/^([\d.]|off$)/i.test(fifth) ? 'nnnnm' : PARTS.q;
        }
        return PARTS[letter] || '';
    };

    // Values, functions and expressions. Gives the kind and the text of the next piece.
    const nextPiece = (code) => {
        const plain = /^\s+|^"[^"]*"?/.exec(code);
        if (plain) {
            return [code[0] === '"' ? 'string' : '', plain[0]];
        }
        const number = NUMBER.exec(code);
        if (number) {
            return ['number', number[0]];
        }
        const word = WORD.exec(code);
        if (!word) {
            return ['', code[0]];
        }
        const rest = code.slice(word[0].length);
        if (/^\s*=(?!=)/.test(rest)) {
            return ['param', word[0]];
        }
        if (KEYWORDS.test(word[0])) {
            return ['keyword', word[0]];
        }
        return [/^\s*\(/.test(rest) ? 'function' : '', word[0]];
    };

    /**
     * Splits a netlist into pieces. Together the pieces are the same text again.
     *
     * @param {String} netlist
     * @param {Boolean} titled False for lines without a title above them, such as the extra lines of a board
     * @returns {Array} Pieces [kind, text]. The kind is empty for text without a colour
     */
    const tokens = (netlist, titled = true) => {
        const list = [];
        const add = (kind, text) => text && list.push([kind, text]);
        const lines = netlist.split('\n');
        // The words that follow, also on the next "+" line.
        let roles = '';
        // The nodes of an XSPICE part can be between [ and ].
        let xspice = false;

        const addRest = (text) => {
            let code = text;
            while (code) {
                const word = roles && (xspice ? /^[^\s=(),{}'"[\]]+/ : /^[^\s=(),{}'"]+(?!\s*[=(])(?=[\s,)]|$)/).exec(code);
                const probe = PROBE.exec(code);
                if (word && !NOT_NODES.test(word[0])) {
                    add(ROLES[roles[0]], word[0]);
                    roles = roles.slice(1);
                    code = code.slice(word[0].length);
                } else if (probe) {
                    add('function', probe[1].slice(0, -1));
                    add('', '(');
                    probe[2].split(/(\s*,\s*)/).forEach((name, i) =>
                        add(i % 2 ? '' : /^i/i.test(probe[1]) && 'part' || 'node', name));
                    code = code.slice(probe[0].length);
                } else {
                    const [kind, piece] = nextPiece(code);
                    // Anything but a space or comma ends the list of nodes.
                    roles = /^[\s,]+$/.test(piece) || xspice && /^[[\]]$/.test(piece) ? roles : '';
                    add(kind, piece);
                    code = code.slice(piece.length);
                }
            }
        };

        // The first line is the title. Empty lines above it are left out before a simulation.
        const title = titled ? lines.findIndex((line) => line.trim()) : -1;
        lines.forEach((line, at) => {
            add('', at ? '\n' : '');
            if (at <= title) {
                add('title', line);
                return;
            }
            const end = commentAt(line);
            const [, space, first, rest] = /^(\s*)(\+|[^\s=(),]*)([^]*)$/.exec(line.slice(0, end));
            add('', space);
            if (first === '+') {
                add('keyword', first);
            } else if (first) {
                const command = first[0] === '.' || /^plot$/i.test(first);
                add(command ? 'command' : 'part', first);
                roles = first[0] !== '.' && command ? '' : rolesOf(first, lines, at);
                xspice = /^a/i.test(first);
            }
            addRest(rest);
            add('comment', line.slice(end));
        });
        return list;
    };

    /**
     * Puts colours and line numbers behind a text area. The text area stays the one that is edited, copied and read aloud:
     * only its letters are transparent, over a copy with colours.
     *
     * @param {HTMLTextAreaElement} area
     * @param {Boolean} titled See tokens
     * @returns {Object} {root: the element to put in the page, update: call it after a script changes the text}
     */
    const attach = (area, titled = true) => {
        const root = document.createElement('div');
        root.className = 'filter-ngspice-code mb-2';
        // A netlist is read from left to right in every language.
        root.dir = 'ltr';
        const back = document.createElement('div');
        // The same classes give the copy the same size of letters.
        back.className = `filter-ngspice-code-back ${area.className}`;
        back.setAttribute('aria-hidden', 'true');
        const text = document.createElement('div');
        back.append(text);
        area.classList.add('filter-ngspice-code-area');
        root.append(back, area);
        // A scroll bar makes the lines of the text area shorter, and the copy has to break them at the same places.
        const align = () => {
            back.style.paddingRight = '';
            const bar = area.offsetWidth - area.clientWidth - (back.offsetWidth - back.clientWidth);
            if (bar > 0) {
                back.style.paddingRight = `${parseFloat(getComputedStyle(back).paddingRight) + bar}px`;
            }
            text.style.transform = `translate(${-area.scrollLeft}px, ${-area.scrollTop}px)`;
        };
        const update = () => {
            const lines = [];
            const addLine = () => {
                const line = document.createElement('div');
                line.className = 'filter-ngspice-code-line';
                // The style sheet shows the number, so that it is not part of the text.
                line.dataset.line = lines.push(line);
            };
            addLine();
            tokens(area.value, titled).forEach(([kind, piece]) => {
                const line = lines[lines.length - 1];
                if (piece === '\n') {
                    line.append(piece);
                    addLine();
                } else if (kind) {
                    const span = document.createElement('span');
                    span.className = `filter-ngspice-${kind}`;
                    span.textContent = piece;
                    line.append(span);
                } else {
                    line.append(piece);
                }
            });
            // Gives the last line its height when it is empty.
            lines[lines.length - 1].append('\n');
            text.replaceChildren(...lines);
            root.style.setProperty('--filter-ngspice-digits', Math.max(2, String(lines.length).length));
            align();
        };
        area.addEventListener('input', update);
        area.addEventListener('scroll', align);
        if (window.ResizeObserver) {
            new ResizeObserver(align).observe(area);
        }
        update();
        return {root, update};
    };

    return {tokens, attach};
});

})(defineAs("filter_ngspice/highlight"));
(function(define) {
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Shows what ngspice wrote during a simulation.
 *
 * @module     filter_ngspice/log
 * @copyright  2026 Adriano Ruseler
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define(['filter_ngspice/csv'], function(Csv) {
    // Lines about how the plugin works with ngspice, not about the circuit.
    const INTERNAL = /ngplot\d|^binary raw file|^Note: No compatibility mode|y\/n \?\s*$/;

    /**
     * The log without the prompts of ngspice and the lines about the plugin itself.
     *
     * @param {String} info What ngspice wrote
     * @param {String} version The version of ngspice
     * @returns {String}
     */
    const tidy = (info, version) => {
        const lines = info.split(/\r?\n/).map((line) => line.replace(/^(ngspice \d+ -> ?)+/, '').trimEnd())
            .filter((line) => !INTERNAL.test(line));
        return `${version || 'ngspice'}\n\n${lines.join('\n')}`.replace(/\n{3,}/g, '\n\n').trim() + '\n';
    };

    const makeButton = (text, action) => {
        const button = document.createElement('button');
        button.className = 'btn btn-secondary btn-sm me-2 mr-2 mb-2';
        button.type = 'button';
        button.textContent = text;
        button.addEventListener('click', action);
        return button;
    };

    /**
     * Adds a button that shows the log and one that downloads it.
     *
     * @param {Element} out The place for the buttons and the log
     * @param {String} text The log
     * @param {Object} view Its property log tells whether the log can be seen. It is kept for the next run
     * @param {Object} texts The texts in the person's language
     */
    const draw = (out, text, view, texts) => {
        const box = document.createElement('pre');
        box.className = 'filter-ngspice-log border rounded p-2 mb-2 small';
        box.style.cssText = 'max-height:420px;overflow:auto';
        box.textContent = text;
        // Can be scrolled with the keyboard. A screen reader does not read it all after each run.
        box.tabIndex = 0;
        const place = document.createElement('div');
        place.className = 'mt-2';
        place.setAttribute('aria-live', 'off');
        const update = () => {
            toggle.textContent = view.log ? texts.hidelog : texts.showlog;
            toggle.setAttribute('aria-expanded', String(view.log));
            box.hidden = !view.log;
        };
        const toggle = makeButton('', () => {
            view.log = !view.log;
            update();
        });
        update();
        place.append(toggle, makeButton(texts.downloadlog, () => Csv.download(text, 'ngspice-log.txt', 'text/plain')), box);
        out.append(place);
    };

    return {tidy, draw};
});

})(defineAs("filter_ngspice/log"));
(function(define) {
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * The digital chips of the board and of netlists: 74HC and 74LS as XSPICE subcircuits.
 *
 * A chip is used gate by gate: "74HC00 2" is the second gate of a 74HC00. The ports of a subcircuit are first the inputs and
 * then the outputs. Supply pins are not used. Outputs with an open collector are modelled as normal outputs.
 *
 * @module     filter_ngspice/logic
 * @copyright  2026 Adriano Ruseler
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define([], function() {
    // In the lines of a subcircuit remember that SPICE makes no difference between CLK and clk.
    const CHIPS = {};
    const LOAD = 'input_load=0.5p';

    // The numbers of the pins of each gate, in the order of the ports.
    const HEX = [[1, 2], [3, 4], [5, 6], [9, 8], [11, 10], [13, 12]];
    const QUAD = [[1, 2, 3], [4, 5, 6], [9, 10, 8], [12, 13, 11]];
    // Gates with the output first, as in the 7401 and 7402.
    const QUADY = [[2, 3, 1], [5, 6, 4], [8, 9, 10], [11, 12, 13]];
    const TRIPLE = [[1, 2, 13, 12], [3, 4, 5, 6], [9, 10, 11, 8]];
    const DUAL = [[1, 2, 4, 5, 6], [9, 10, 12, 13, 8]];
    const EIGHT = [[1, 2, 3, 4, 5, 6, 11, 12, 8]];

    /*
     * Adds a chip. about: a short text for the list. ins and outs: the names of the ports. pins: see above. body: the lines of
     * the subcircuit. models: {name in the lines: [XSPICE model, delay when rising, delay when falling, in ns]}.
     */
    const add = (name, about, ins, outs, pins, body, models) => {
        const [inputs, outputs] = [ins.split(' '), outs.split(' ')];
        CHIPS[name] = {name, about, ins: inputs, outs: outputs, pins,
            lines: () => [`.subckt ${name} ${ins} ${outs}`, ...body,
                ...Object.keys(models).map((key) => {
                    const [kind, rise, fall] = models[key];
                    // The delays of a flip-flop are added up by ngspice.
                    const clocked = {'d_dff': 'clk_delay', 'd_jkff': 'clk_delay', 'd_dlatch': 'enable_delay'}[kind];
                    const delays = clocked ? [`${clocked}=${rise - 1}n set_delay=${rise - 1}n reset_delay=${rise - 1}n ic=0`,
                        ...(kind === 'd_dlatch' ? [`data_delay=${rise - 1}n`] : []), 'rise_delay=1n fall_delay=1n'].join(' ') :
                        `rise_delay=${rise}n fall_delay=${fall || rise}n ${LOAD}`;
                    return `.model ${key} ${kind}(${delays})`;
                }), '.ends']};
    };

    const INPUTS = 'A B C D E F G H'.split(' ');
    const gate = (name, kind, count, pins, rise, fall, note) => {
        const ins = INPUTS.slice(0, count).join(' ');
        const about = {inverter: 'NOT', buffer: 'BUF'}[kind] || `${kind.toUpperCase()} ${count}`;
        add(name, about + (note ? `, ${note}` : ''), ins, 'Y', pins, [`a1 ${count > 1 ? `[${ins}]` : ins} Y gate`],
            {gate: [`d_${kind}`, rise, fall]});
    };
    const OC = 'open collector';
    const SCHMITT = 'Schmitt';
    [
        ['74HC00', 'nand', 2, QUAD, 9, 9], ['74HC01', 'nand', 2, QUADY, 11, 9, OC], ['74HC02', 'nor', 2, QUADY, 9, 9],
        ['74HC03', 'nand', 2, QUAD, 11, 9, OC], ['74HC04', 'inverter', 1, HEX, 9, 9], ['74HC05', 'inverter', 1, HEX, 11, 9, OC],
        ['74HC08', 'and', 2, QUAD, 9, 9], ['74HC09', 'and', 2, QUAD, 11, 9, OC], ['74HC10', 'nand', 3, TRIPLE, 10, 10],
        ['74HC11', 'and', 3, TRIPLE, 10, 10], ['74HC14', 'inverter', 1, HEX, 12, 12, SCHMITT],
        ['74HC20', 'nand', 4, DUAL, 11, 11], ['74HC21', 'and', 4, DUAL, 11, 11], ['74HC27', 'nor', 3, TRIPLE, 10, 10],
        ['74HC30', 'nand', 8, EIGHT, 14, 14], ['74HC32', 'or', 2, QUAD, 9, 9], ['74HC36', 'nor', 2, QUAD, 9, 9],
        ['74HC86', 'xor', 2, QUAD, 11, 11],
        ['74LS00', 'nand', 2, QUAD, 9, 10], ['74LS01', 'nand', 2, QUADY, 17, 15, OC], ['74LS02', 'nor', 2, QUADY, 10, 10],
        ['74LS03', 'nand', 2, QUAD, 17, 15, OC], ['74LS04', 'inverter', 1, HEX, 9, 10],
        ['74LS05', 'inverter', 1, HEX, 17, 15, OC], ['74LS07', 'buffer', 1, HEX, 6, 20, OC], ['74LS08', 'and', 2, QUAD, 8, 10],
        ['74LS09', 'and', 2, QUAD, 18, 18, OC], ['74LS10', 'nand', 3, TRIPLE, 9, 10], ['74LS11', 'and', 3, TRIPLE, 8, 10],
        ['74LS12', 'nand', 3, TRIPLE, 17, 15, OC], ['74LS13', 'nand', 4, DUAL, 15, 18, SCHMITT],
        ['74LS14', 'inverter', 1, HEX, 15, 15, SCHMITT], ['74LS15', 'and', 3, TRIPLE, 20, 17, OC],
        ['74LS17', 'buffer', 1, HEX, 6, 20, OC], ['74LS18', 'nand', 4, DUAL, 15, 15, SCHMITT],
        ['74LS20', 'nand', 4, DUAL, 9, 10], ['74LS21', 'and', 4, DUAL, 8, 10], ['74LS22', 'nand', 4, DUAL, 17, 15, OC],
        ['74LS24', 'nand', 2, QUAD, 13, 25, SCHMITT], ['74LS26', 'nand', 2, QUAD, 17, 15, OC],
        ['74LS27', 'nor', 3, TRIPLE, 10, 10], ['74LS28', 'nor', 2, QUADY, 12, 12], ['74LS30', 'nand', 8, EIGHT, 8, 13],
        ['74LS32', 'or', 2, QUAD, 14, 14], ['74LS33', 'nor', 2, QUADY, 20, 18, OC], ['74LS37', 'nand', 2, QUAD, 12, 12],
        ['74LS38', 'nand', 2, QUAD, 20, 18, OC], ['74LS40', 'nand', 4, DUAL, 12, 12], ['74LS86', 'xor', 2, QUAD, 14, 12],
    ].forEach((row) => gate(...row));

    // One of the two elements of 47 ns. The chip also has inverters of 28 ns and NAND gates.
    add('74LS31', 'BUF, delay', 'A', 'Y', [[3, 4], [13, 12]], ['a1 A Y gate'], {gate: ['d_buffer', 47, 47]});

    // AND gates into one OR or NOR gate.
    const wide = (name, about, last, groups, pins, delay) => {
        const ins = groups.join(' ');
        add(name, about, ins, 'Y', [pins], [...groups.map((g, i) => `a${i} [${g}] n${i} both`),
            `a9 [${groups.map((g, i) => `n${i}`).join(' ')}] Y last`], {both: ['d_and', delay], last: [last, delay]});
    };
    ['74HC51', '74LS51'].forEach((name) => wide(name, 'AND-NOR 2-2', 'd_nor', ['A B', 'C D'], [2, 3, 4, 5, 6], 6));
    wide('74HC58', 'AND-OR 2-2', 'd_or', ['A B', 'C D'], [2, 3, 4, 5, 6], 6);
    wide('74LS54', 'AND-NOR 2-3-3-2', 'd_nor', ['A B', 'C D E', 'F G H', 'I J'], [1, 2, 3, 4, 5, 9, 10, 11, 12, 13, 6], 6);
    wide('74LS55', 'AND-NOR 4-4', 'd_nor', ['A B C D', 'E F G H'], [1, 2, 3, 4, 10, 11, 12, 13, 8], 6);

    const bits = (n) => ['A', 'B', 'C', 'D'].map((x, i) => (Math.floor(n / 2 ** i) % 2 ? x : 'n' + x)).join(' ');
    const INVERT = ['aa A nA inv', 'ab B nB inv', 'ac C nC inv', 'ad D nD inv'];
    [['74HC42', 12], ['74LS42', 14]].forEach(([name, delay]) => add(name, 'BCD to decimal', 'A B C D',
        'Y0 Y1 Y2 Y3 Y4 Y5 Y6 Y7 Y8 Y9', [[15, 14, 13, 12, 1, 2, 3, 4, 5, 6, 7, 9, 10, 11]],
        [...INVERT, ...Array.from({length: 10}, (_, n) => `a${n} [${bits(n)}] Y${n} nand`)],
        {inv: ['d_inverter', 4], nand: ['d_nand', delay]}));

    // SPICE makes no difference between a and A, so the segments are OA to OG. The products that
    // switch a segment off are those of the data sheet: 6 has no top bar, 9 no bottom bar.
    const SEGMENTS = [['A nB nC nD', 'C nA', 'B D'], ['A nB C', 'nA B C', 'B D'], ['nA B nC', 'C D'],
        ['A nB nC', 'nA nB C', 'A B C'], ['A', 'nB C'], ['A B', 'B nC', 'A nC nD'], ['A B C', 'nB nC nD']];
    // The node blank switches all segments off, and the input test switches all of them on when it is low.
    const segments = (low, blank, test) => [].concat(...SEGMENTS.map((products, i) => {
        const names = products.map((p, k) => (p.includes(' ') ? `p${i}${k}` : p));
        return [...products.map((p, k) => (p.includes(' ') ? `ap${i}${k} [${p}] p${i}${k} and` : '')).filter((l) => l),
            // The node off is 1 for a dark segment, before the blanking and lamp test.
            `af${i} [${names.join(' ')}] off${i} or`,
            test ? `at${i} [off${i} ${test}] dark${i} and` : `at${i} off${i} dark${i} buf`,
            `as${i} [dark${i} ${blank}] O${'ABCDEFG'[i]} ${low ? 'or' : 'nor'}`];
    }));
    const DECODER = {inv: ['d_inverter', 4], and: ['d_and', 6], or: ['d_or', 6], nor: ['d_nor', 6], buf: ['d_buffer', 6]};
    ['74LS47', '74LS48'].forEach((name, i) => add(name, `BCD to 7 segments, ${i ? 'active high' : `active low, ${OC}`}`,
        'A B C D LT RBI BI', 'OA OB OC OD OE OF OG', [[7, 1, 2, 6, 3, 5, 4, 13, 12, 11, 10, 9, 15, 14]],
        // A zero stays dark while RBI is low. BI is only an input here: the chip also uses that pin as an output.
        [...INVERT, 'ar RBI nRBI inv', 'ai BI nBI inv', 'az [nA nB nC nD nRBI LT] zero and', 'abl [nBI zero] blank or',
            ...segments(!i, 'blank', 'LT')], DECODER));
    add('74LS49', `BCD to 7 segments, active high, ${OC}`, 'A B C D BI', 'OA OB OC OD OE OF OG',
        [[5, 1, 2, 4, 3, 11, 10, 9, 8, 6, 13, 12]],
        [...INVERT, 'ai BI nBI inv', ...segments(false, 'nBI', '')], DECODER);

    // Flip-flops. Those of the 73, 76 and 78 change on the falling edge.
    add('74HC73', 'JK flip-flop', 'CLK J K CLR', 'Q QN', [[1, 14, 3, 2, 12, 13], [5, 7, 10, 6, 9, 8]],
        ['a1 CLK fall inv', 'a2 CLR reset inv', 'a3 J K fall null reset Q QN ff'], {inv: ['d_inverter', 1], ff: ['d_jkff', 16]});
    [['74HC76', [[1, 2, 3, 4, 16, 15, 14], [6, 7, 8, 9, 12, 11, 10]]],
        ['74HC78', [[1, 2, 5, 3, 14, 13, 12], [1, 6, 5, 10, 7, 9, 8]]]].forEach(([name, pins]) =>
        add(name, 'JK flip-flop', 'CLK PRE CLR J K', 'Q QN', pins, ['a1 CLK fall inv', 'a2 PRE set inv', 'a3 CLR reset inv',
            'a4 J K fall set reset Q QN ff'], {inv: ['d_inverter', 1], ff: ['d_jkff', 16]}));
    add('74HC74', 'D flip-flop', 'CLR D CLK PRE', 'Q QN', [[1, 2, 3, 4, 5, 6], [13, 12, 11, 10, 9, 8]],
        ['a1 PRE set inv', 'a2 CLR reset inv', 'a3 D CLK set reset Q QN ff'], {inv: ['d_inverter', 1], ff: ['d_dff', 14]});
    ['74HC75', '74LS75'].forEach((name) => add(name, '2 D latches', 'D1 D2 C', 'Q1 QN1 Q2 QN2',
        [[2, 3, 13, 16, 1, 15, 14], [6, 7, 4, 10, 11, 9, 8]],
        ['a1 D1 C null null Q1 QN1 ff', 'a2 D2 C null null Q2 QN2 ff'], {ff: ['d_dlatch', 14]}));
    ['74HC77', '74LS77'].forEach((name) => add(name, '2 D latches', 'D1 D2 C', 'Q1 Q2', [[1, 2, 12, 14, 13], [5, 6, 3, 9, 8]],
        ['a1 D1 C null null Q1 null ff', 'a2 D2 C null null Q2 null ff'], {ff: ['d_dlatch', 14]}));

    // Compares A and B. The cascade inputs count only when they are equal.
    const equal = [0, 1, 2, 3].map((i) => `eq${i}`);
    const more = (x, y, out) => [3, 2, 1, 0].map((i) =>
        `a${out}${i} [${equal.slice(i + 1).concat(`${x}${i}`, `n${y}${i}`).join(' ')}] ${out}${i} and`);
    ['74HC85', '74LS85'].forEach((name) => add(name, 'comparator 4 bits', 'A0 A1 A2 A3 B0 B1 B2 B3 ILT IEQ IGT', 'OLT OEQ OGT',
        [[10, 12, 13, 15, 9, 11, 14, 1, 2, 3, 4, 7, 6, 5]],
        [...[].concat(...[0, 1, 2, 3].map((i) => [`ax${i} [A${i} B${i}] eq${i} xnor`, `am${i} A${i} nA${i} inv`,
            `an${i} B${i} nB${i} inv`])), `aall [${equal.join(' ')}] all and`, ...more('A', 'B', 'gt'), ...more('B', 'A', 'lt'),
        'ail ILT nILT inv', 'aie IEQ nIEQ inv', 'aig IGT nIGT inv', 'ag [all nILT nIEQ] gt and', 'al [all nIGT nIEQ] lt and',
        'aeq [all IEQ] OEQ and', 'aogt [gt3 gt2 gt1 gt0 gt] OGT or', 'aolt [lt3 lt2 lt1 lt0 lt] OLT or'],
        {xnor: ['d_xnor', 6], inv: ['d_inverter', 2], and: ['d_and', 6], or: ['d_or', 6]}));

    // Counters change on the falling edge. FF: a flip-flop that toggles when its clock falls. Five counts 0 to 4 in B, C and D.
    const toggle = (q, clock, set, reset) => [`ai${q} ${clock} c${q} inv`, `at${q} n${q} c${q} ${set} ${reset} ${q} n${q} ff`];
    const five = (clock, [b, c, d], reset, set) => [`aif ${clock} cf inv`, `aj [n${b} n${d}] j${b} and`, `ak [${b} ${c}] j${d} and`,
        `afb j${b} cf null ${reset} ${b} n${b} ff`, ...toggle(c, b, 'null', reset),
        `afd j${d} cf ${set} ${set === 'null' ? reset : 'z'} ${d} n${d} ff`];
    const counterModels = (delay) => ({inv: ['d_inverter', 2], and: ['d_and', 3], or: ['d_or', 3], ff: ['d_dff', delay]});
    [['74HC93', 14], ['74LS93', 12]].forEach(([name, delay]) => add(name, 'counter 2 and 8', 'CKA CKB R01 R02', 'QA QB QC QD',
        [[14, 1, 2, 3, 12, 9, 8, 11]],
        ['a1 [R01 R02] r and', ...toggle('QA', 'CKA', 'null', 'r'), ...toggle('QB', 'CKB', 'null', 'r'),
            ...toggle('QC', 'QB', 'null', 'r'), ...toggle('QD', 'QC', 'null', 'r')], counterModels(delay)));
    // Setting to 9 is stronger than clearing.
    add('74LS90', 'counter 2 and 5', 'CKA CKB R01 R02 R91 R92', 'QA QB QC QD', [[14, 1, 2, 3, 6, 7, 12, 9, 8, 11]],
        ['a1 [R01 R02] r0 and', 'a2 [R91 R92] s and', 'a3 s ns inv', 'a4 [r0 ns] z and', 'a5 [r0 s] r or',
            ...toggle('QA', 'CKA', 's', 'z'), ...five('CKB', ['QB', 'QC', 'QD'], 'r', 's')], counterModels(12));
    // B and C count 0, 1, 2 and D changes after that, so that the outputs go from 0 to 5 and from 8 to 13.
    add('74LS92', 'counter 2 and 6', 'CKA CKB R01 R02', 'QA QB QC QD', [[14, 1, 6, 7, 12, 11, 9, 8]],
        ['a1 [R01 R02] r and', ...toggle('QA', 'CKA', 'null', 'r'), 'a2 CKB cf inv', 'a3 [nQB nQC] jb and',
            'a4 jb cf null r QB nQB ff', 'a5 QB cf null r QC nQC ff', ...toggle('QD', 'QC', 'null', 'r')], counterModels(12));
    // The first counter of the chip. The second has only one clock.
    add('74LS68', 'counter 2 and 5', 'CKA CKB CLR', 'QA QB QC QD', [[1, 15, 4, 14, 2, 13, 3]],
        ['a1 CLR r inv', ...toggle('QA', 'CKA', 'null', 'r'), ...five('CKB', ['QB', 'QC', 'QD'], 'r', 'null')], counterModels(12));
    add('74LS69', 'counter 2 and 8', 'CKA CKB CLR', 'QA QB QC QD', [[1, 15, 4, 14, 2, 13, 3]],
        ['a1 CLR r inv', ...toggle('QA', 'CKA', 'null', 'r'), ...toggle('QB', 'CKB', 'null', 'r'),
            ...toggle('QC', 'QB', 'null', 'r'), ...toggle('QD', 'QC', 'null', 'r')], counterModels(12));
    // Dividers for clocks from the mains, 50 Hz or 60 Hz. C is B divided by two.
    add('74LS56', 'divider 5, 5 and 10', 'CKA CKB CLR', 'QA QB QC', [[5, 1, 6, 3, 7, 8]],
        ['a0 CKA ca inv', 'a1 [nx nQA] jx and', 'a2 [x y] ja and', 'a3 jx ca null CLR x nx ff', ...toggle('y', 'x', 'null', 'CLR'),
            'a5 ja ca null CLR QA nQA ff', ...five('CKB', ['u', 'v', 'QB'], 'CLR', 'null'), ...toggle('QC', 'QB', 'null', 'CLR')],
        counterModels(12));
    add('74LS57', 'divider 6, 5 and 10', 'CKA CKB CLR', 'QA QB QC', [[5, 1, 6, 3, 7, 8]],
        ['a0 CKA ca inv', 'a1 [nx ny] jx and', 'a3 jx ca null CLR x nx ff', 'a4 x ca null CLR y ny ff',
            ...toggle('QA', 'y', 'null', 'CLR'), ...five('CKB', ['u', 'v', 'QB'], 'CLR', 'null'),
            ...toggle('QC', 'QB', 'null', 'CLR')], counterModels(12));

    // Shift registers change on the rising edge.
    add('74LS91', 'shift register 8 bits', 'A B CLK', 'Q QN', [[12, 11, 9, 13, 14]],
        ['a0 [A B] s0 and', ...[1, 2, 3, 4, 5, 6, 7].map((i) => `a${i} s${i - 1} CLK null null s${i} null ff`),
            'a8 s7 CLK null null Q QN ff'], {and: ['d_and', 3], ff: ['d_dff', 12]});
    add('74LS96', 'shift register 5 bits', 'CLR SER PE A B C D E CLK', 'QA QB QC QD QE',
        [[16, 9, 8, 2, 3, 4, 6, 7, 1, 15, 14, 13, 11, 10]],
        ['a0 CLR r inv', ...['A', 'B', 'C', 'D', 'E'].reduce((lines, x, i) => lines.concat(`ap${i} [PE ${x}] load${x} and`,
            `af${i} ${i ? `Q${'ABCDE'[i - 1]}` : 'SER'} CLK load${x} r Q${x} null ff`), [])],
        {inv: ['d_inverter', 2], and: ['d_and', 3], ff: ['d_dff', 12]});

    /**
     * Reads the value of a chip on the board: "74HC00" or "74HC00 2".
     *
     * @param {String} value
     * @returns {Object|null} {chip, gate: 0 for the first, pins: [{name, number, input}]}, or null for an unknown one
     */
    const find = (value) => {
        const m = /^\s*(74\w+)(?:\s+(\d))?\s*$/.exec(String(value).toUpperCase());
        const chip = m && Object.prototype.hasOwnProperty.call(CHIPS, m[1]) ? CHIPS[m[1]] : null;
        const at = m && m[2] ? m[2] - 1 : 0;
        if (!chip || !chip.pins[at]) {
            return null;
        }
        return {chip, gate: at, pins: chip.ins.concat(chip.outs).map((name, i) =>
            ({name, number: chip.pins[at][i], input: i < chip.ins.length}))};
    };

    /**
     * Adds the subcircuits of the chips that a netlist uses and does not define: "X1 a b y 74HC00".
     * They go to the end, so that the lines keep their numbers.
     *
     * @param {String} netlist
     * @returns {String}
     */
    const complete = (netlist) => {
        // Lines that begin with + belong to the line before.
        const lines = netlist.replace(/\r/g, '').replace(/\n[ \t]*\+/g, ' ').split('\n').slice(1);
        const own = new Set();
        const used = new Set();
        lines.forEach((line) => {
            const words = line.replace(/\s*=\s*/g, '=').split(/[;$]/)[0].trim().toUpperCase().split(/\s+/);
            if (words[0] === '.SUBCKT') {
                own.add(words[1]);
            } else if (words[0][0] === 'X') {
                const end = words.findIndex((word) => word.includes('=') || word === 'PARAMS:');
                used.add(words[(end < 0 ? words.length : end) - 1]);
            }
        });
        const missing = Object.keys(CHIPS).filter((name) => used.has(name) && !own.has(name));
        if (!missing.length) {
            return netlist;
        }
        const added = [].concat(...missing.map((name) => CHIPS[name].lines())).join('\n');
        const end = /\n[ \t]*\.end[ \t]*(?:\r?\n\s*)*$/i.exec(netlist);
        return end ? `${netlist.slice(0, end.index)}\n${added}${end[0]}` : `${netlist.trimEnd()}\n${added}\n`;
    };

    return {CHIPS, find, complete};
});

})(defineAs("filter_ngspice/logic"));
(function(define) {
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Real diodes and transistors, chosen on the board by their part number. No page code here: the grading service uses this file too.
 *
 * The texts ZETEX and DIODES are not part of the plugin's own code. They are models of Diodes Incorporated, whose notices stand at
 * their beginning and have the terms. The values are unchanged; rulers, empty lines and further copies of the notice are left out.
 * The JFETs are from JFET.LIB of Spectrum Software (Bill Steele). The LEDs and Zener diodes (GENERAL) are typical values from two
 * lists without an author, LED_USO_GERAL.LIB and ZENER_USO_GERAL.LIB, and not from the manufacturers.
 *
 * @module     filter_ngspice/models
 * @copyright  2026 Adriano Ruseler
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define([], function() {
    const ZETEX = `
*                (c)  2005 Zetex Semiconductors plc
*
*   The copyright in these models  and  the designs embodied belong
*   to Zetex Semiconductors plc (" Zetex ").  They  are  supplied
*   free of charge by Zetex for the purpose of research and design
*   and may be used or copied intact  (including this notice)  for
*   that purpose only.  All other rights are reserved. The models
*   are believed accurate but  no condition  or warranty  as to their
*   merchantability or fitness for purpose is given and no liability
*   in respect of any use is accepted by Zetex PLC, its distributors
*   or agents.
*
*   Zetex Semiconductors plc, Zetex Technology Park, Chadderton,
*   Oldham, United Kingdom, OL9 9LL
*Zetex 2N7002 Spice Model v1.0 Last Revised 3/5/00
.SUBCKT 2N7002 3 4 5
* Nodes        D G S
M1 3 2 5 5 MOD1
RG 4 2 343
RL 3 5 6E6
C1 2 5 23.5P
C2 3 2 4.5P
D1 5 3 DIODE1
.MODEL MOD1 NMOS VTO=2.474 RS=1.68 RD=0.0 IS=1E-15 KP=0.296
+CBD=53.5P PB=1 LAMBDA=267E-6
.MODEL DIODE1 D IS=1.254E-13 N=1.0207 RS=0.222
.ENDS 2N7002
***2N7002A*SRC=2N7002A;DI_2N7002A;
***MOSFETs N;Enh;60.0V 0.115A 5.00ohms  Diodes Inc. MOSFET
.MODEL DI_2N7002A  NMOS( LEVEL=1 VTO=2.00 KP=55.7m  GAMMA=2.48
+ PHI=.75  LAMBDA=69.6u RD=0.700 RS=0.700
+ IS=57.5f  PB=0.800 MJ=0.460 CBD=9.88p
+ CBS=11.9p  CGSO=16.8n CGDO=14.0n CGBO=199n  )
*   -- Assumes default L=100U W=100U --
***2N7002DW*SRC=2N7002DW;DI_2N7002DW;
***MOSFETs N;Enh;60.0V 0.115A 3.20ohms  Diodes Inc. MOSFET - One element of dual
.MODEL DI_2N7002DW  NMOS( LEVEL=1 VTO=1.50 KP=32.0m  GAMMA=1.86
+ PHI=.75  LAMBDA=34.2u RD=0.448 RS=0.448
+ IS=57.5f  PB=0.800 MJ=0.460 CBD=44.5p
+ CBS=53.4p  CGSO=24.0n CGDO=20.0n CGBO=176n  )
*   -- Assumes default L=100U W=100U --
***2N7002E*SRC=2N7002E;DI_2N7002E;
***MOSFETs N;Enh;60.0V 0.240A 4.00ohms  Diodes Inc. MOSFET
.MODEL DI_2N7002E  NMOS( LEVEL=1 VTO=2.50 KP=781u  GAMMA=3.10
+ PHI=.75  LAMBDA=83.2u RD=0.560 RS=0.560
+ IS=120f  PB=0.800 MJ=0.460 CBD=44.5p
+ CBS=53.4p  CGSO=24.0n CGDO=20.0n CGBO=176n  )
*   -- Assumes default L=100U W=100U --
***2N7002K*SRC=2N7002K;DI_2N7002K;
***MOSFETs N;Enh;60.0V 0.300A 2.00ohms  Diodes Inc. MOSFET
.MODEL DI_2N7002K  NMOS( LEVEL=1 VTO=2.50 KP=32.0m  GAMMA=3.10
+ PHI=.75  LAMBDA=104u RD=0.280 RS=0.280
+ IS=150f  PB=0.800 MJ=0.460 CBD=98.8p
+ CBS=119p  CGSO=60.0n CGDO=50.0n CGBO=390n  )
*   -- Assumes default L=100U W=100U --
***2N7002T*SRC=2N7002T;DI_2N7002T;
***MOSFETs N;Enh;60.0V 0.115A 2.00ohms  Didoes Inc. MOSFET
.MODEL DI_2N7002T  NMOS( LEVEL=1 VTO=1.50 KP=32.0m  GAMMA=1.86
+ PHI=.75  LAMBDA=40.0u RD=0.280 RS=0.280
+ IS=57.5f  PB=0.800 MJ=0.460 CBD=44.5p
+ CBS=53.4p  CGSO=24.0n CGDO=20.0n CGBO=176n  )
*   -- Assumes default L=100U W=100U --
***2N7002W*SRC=2N7002W;DI_2N7002W;
***MOSFETs N;Enh;60.0V 0.115A 3.20ohms  Diodes Inc. MOSFET
.MODEL DI_2N7002W  NMOS( LEVEL=1 VTO=1.50 KP=32.0m  GAMMA=1.86
+ PHI=.75  LAMBDA=40.0u RD=0.448 RS=0.448
+ IS=57.5f  PB=0.800 MJ=0.460 CBD=44.5p
+ CBS=53.4p  CGSO=24.0n CGDO=20.0n CGBO=176n  )
*   -- Assumes default L=100U W=100U --
`;

    const DIODES = `
*         (c)  2014 Diodes Inc
*   The copyright in these models  and  the designs embodied belong
*   to Diodes Incorporated (" Zetex ").  They  are  supplied
*   free of charge by Zetex for the purpose of research and design
*   and may be used or copied intact  (including this notice)  for
*   that purpose only.  All other rights are reserved.  The models
*   are believed accurate but no condition  or warranty  as to their
*   merchantability or fitness for purpose is given and no liability
*   in respect of any use is accepted by Diodes Incorporated, its distributors
*   or agents.
*
*   Diodes Zetex Semiconductors Ltd, Zetex Technology Park, Chadderton,
*   Oldham, United Kingdom, OL9 9LL
*SRC=10A01;DI_10A01;Diodes;Si;  50.0V  10.0A  3.00us   Diodes Inc. 10A Rectifier
.MODEL DI_10A01 D  ( IS=844n RS=2.06m BV=50.0 IBV=10.0u
+ CJO=277p  M=0.333 N=2.06 TT=4.32u )
*SRC=10A02;DI_10A02;Diodes;Si;  100V  10.0A  3.00us   Diodes Inc. 10A Rectifier
.MODEL DI_10A02 D  ( IS=844n RS=2.06m BV=100 IBV=10.0u
+ CJO=277p  M=0.333 N=2.06 TT=4.32u )
*SRC=10A03;DI_10A03;Diodes;Si;  200V  10.0A  3.00us   Diodes Inc. 10A Rectifier
.MODEL DI_10A03 D  ( IS=844n RS=2.06m BV=200 IBV=10.0u
+ CJO=277p  M=0.333 N=2.06 TT=4.32u )
*SRC=10A04;DI_10A04;Diodes;Si;  400V  10.0A  3.00us   Diodes Inc. 10A Rectifier
.MODEL DI_10A04 D  ( IS=844n RS=2.06m BV=400 IBV=10.0u
+ CJO=277p  M=0.333 N=2.06 TT=4.32u )
*SRC=10A05;DI_10A05;Diodes;Si;  600V  10.0A  3.00us   Diodes Inc. 10A Rectifier
.MODEL DI_10A05 D  ( IS=844n RS=2.06m BV=600 IBV=10.0u
+ CJO=148p  M=0.333 N=2.06 TT=4.32u )
*SRC=10A06;DI_10A06;Diodes;Si;  800V  10.0A  3.00us   Diodes Inc. 10A Rectifier
.MODEL DI_10A06 D  ( IS=844n RS=2.06m BV=800 IBV=10.0u
+ CJO=148p  M=0.333 N=2.06 TT=4.32u )
*SRC=10A07;DI_10A07;Diodes;Si;  1.00kV  10.0A  3.00us   Diodes Inc. 10A Rectifier
.MODEL DI_10A07 D  ( IS=844n RS=2.06m BV=1.00k IBV=10.0u
+ CJO=148p  M=0.333 N=2.06 TT=4.32u )
*SRC=1N4001;DI_1N4001;Diodes;Si;  50.0V  1.00A  3.00us   Diodes, Inc. diode
.MODEL DI_1N4001 D  ( IS=76.9p RS=42.0m BV=50.0 IBV=5.00u
+ CJO=39.8p  M=0.333 N=1.45 TT=4.32u )
*SRC=1N4001G;DI_1N4001G;Diodes;Si;  50.0V  1.00A  2.00us   Diodes Inc. Glass Passivated Rectifier
.MODEL DI_1N4001G D  ( IS=65.4p RS=42.2m BV=50.0 IBV=5.00u
+ CJO=14.8p  M=0.333 N=1.36 TT=2.88u )
*SRC=1N4002;DI_1N4002;Diodes;Si;  100V  1.00A  3.00us   Diodes, Inc. diode
.MODEL DI_1N4002 D  ( IS=76.9p RS=42.0m BV=100 IBV=5.00u
+ CJO=39.8p  M=0.333 N=1.45 TT=4.32u )
*SRC=1N4002G;DI_1N4002G;Diodes;Si;  100V  1.00A  2.00us   Diodes Inc. Glass Passivated Rectifier
.MODEL DI_1N4002G D  ( IS=65.4p RS=42.2m BV=100 IBV=5.00u
+ CJO=14.8p  M=0.333 N=1.36 TT=2.88u )
*SRC=1N4003;DI_1N4003;Diodes;Si;  200V  1.00A  3.00us   Diodes, Inc. diode
.MODEL DI_1N4003 D  ( IS=76.9p RS=42.0m BV=200 IBV=5.00u
+ CJO=39.8p  M=0.333 N=1.45 TT=4.32u )
*SRC=1N4003G;DI_1N4003G;Diodes;Si;  200V  1.00A  2.00us   Diodes Inc. Glass Passivated Rectifier
.MODEL DI_1N4003G D  ( IS=65.4p RS=42.2m BV=200 IBV=5.00u
+ CJO=14.8p  M=0.333 N=1.36 TT=2.88u )
*SRC=1N4004;DI_1N4004;Diodes;Si;  400V  1.00A  3.00us   Diodes, Inc. diode
.MODEL DI_1N4004 D  ( IS=76.9p RS=42.0m BV=400 IBV=5.00u
+ CJO=39.8p  M=0.333 N=1.45 TT=4.32u )
*SRC=1N4004G;DI_1N4004G;Diodes;Si;  400V  1.00A  2.00us   Diodes Inc. Glass Passivated Rectifier
.MODEL DI_1N4004G D  ( IS=65.4p RS=42.2m BV=400 IBV=5.00u
+ CJO=14.8p  M=0.333 N=1.36 TT=2.88u )
*SRC=1N4005;DI_1N4005;Diodes;Si;  600V  1.00A  3.00us   Diodes, Inc. diode
.MODEL DI_1N4005 D  ( IS=76.9p RS=42.0m BV=600 IBV=5.00u
+ CJO=26.5p  M=0.333 N=1.45 TT=4.32u )
*SRC=1N4005G;DI_1N4005G;Diodes;Si;  600V  1.00A  2.00us   Diodes Inc. Glass Passivated Rectifier
.MODEL DI_1N4005G D  ( IS=65.4p RS=42.2m BV=600 IBV=5.00u
+ CJO=14.8p  M=0.333 N=1.36 TT=2.88u )
*SRC=1N4006;DI_1N4006;Diodes;Si;  800V  1.00A  3.00us   Diodes, Inc. diode
.MODEL DI_1N4006 D  ( IS=76.9p RS=42.0m BV=800 IBV=5.00u
+ CJO=26.5p  M=0.333 N=1.45 TT=4.32u )
*SRC=1N4006G;DI_1N4006G;Diodes;Si;  800V  1.00A  2.00us   Diodes Inc. Glass Passivated Rectifier
.MODEL DI_1N4006G D  ( IS=65.4p RS=42.2m BV=800 IBV=5.00u
+ CJO=14.8p  M=0.333 N=1.36 TT=2.88u )
*SRC=1N4007;DI_1N4007;Diodes;Si;  1.00kV  1.00A  3.00us   Diodes, Inc. diode
.MODEL DI_1N4007 D  ( IS=76.9p RS=42.0m BV=1.00k IBV=5.00u
+ CJO=26.5p  M=0.333 N=1.45 TT=4.32u )
*SRC=1N4007G;DI_1N4007G;Diodes;Si;  1.00kV  1.00A  2.00us   Diodes Inc. Glass Passivated Rectifier
.MODEL DI_1N4007G D  ( IS=65.4p RS=42.2m BV=1.00k IBV=5.00u
+ CJO=14.8p  M=0.333 N=1.36 TT=2.88u )
*SRC=1N4148W;1N4148W;Diodes;Si;  75.0V  0.300A  4.00ns   Diodes Inc.
.MODEL 1N4148W D  ( IS=10.4n RS=51.5m BV=75.0 IBV=1.00u
+ CJO=2.00p  M=0.333 N=2.07 TT=5.76n )
*SRC=1N4148WS;1N4148WS;Diodes;Si;  75.0V  0.300A  4.00ns   Diodes Inc. Switching Diode
.MODEL 1N4148WS D  ( IS=10.4n RS=51.5m BV=75.0 IBV=1.00u
+ CJO=2.00p  M=0.333 N=2.07 TT=5.76n )
*SRC=1N4148WT;DI_1N4148WT;Diodes;Si;  80.0V  0.125A  4.00ns   Diodes Inc. Switching
.MODEL DI_1N4148WT D  ( IS=111n RS=0.628 BV=80.0 IBV=1.00u
+ CJO=2.00p  M=0.333 N=1.70 TT=5.76n )
*SRC=1N4448HLP;DI_1N4448HLP;Diodes;Si;  80.0V  0.250A  4.00ns   Diodes Inc. Switching Diode
.MODEL DI_1N4448HLP D  ( IS=3.2n RS=0.761 BV=100.0 IBV=100n ISR=5n
+ CJO=1.3p  M=0.21 VJ=.5 N=1.88 TT=3n )
*SRC=1N4448HWS;DI_1N4448HWS;Diodes;Si;  80.0V  0.500A  4.00ns   Diodes Inc. Switching Diode
.MODEL DI_1N4448HWS D  ( IS=24.7n RS=84.4m BV=80.0 IBV=100n
+ CJO=3.50p  M=0.333 N=2.12 TT=5.76n )
*SRC=1N4448HWT;DI_1N4448HWT;Diodes;Si;  80.0V  0.250A  4.00ns   Diodes Inc. Switching
.MODEL DI_1N4448HWT D  ( IS=137f RS=0.168 BV=80.0 IBV=100n
+ CJO=3.56p  M=0.333 N=1.11 TT=5.76n )
*SRC=1N4448W;DI_1N4448W;Diodes;Si;  75.0V  0.250A  4.00ns   Diodes Inc.
.MODEL DI_1N4448W D  ( IS=355p RS=0.168 BV=75.0 IBV=2.50u
+ CJO=4.00p  M=0.333 N=1.70 TT=5.76n )
*SRC=1N4448WS;DI_1N4448WS;Diodes;Si;  75.0V  0.500A  4.00ns   Diodes Inc. Switching Diode
.MODEL DI_1N4448WS D  ( IS=24.7n RS=84.4m BV=75.0 IBV=2.50u
+ CJO=4.00p  M=0.333 N=2.12 TT=5.76n )
*SRC=1N4933;DI_1N4933;Diodes;Si;  50.0V  1.00A  200ns   Diodes Inc. Fast Rectifier
.MODEL DI_1N4933 D  ( IS=830n RS=34.0m BV=50.0 IBV=5.00u
+ CJO=26.5p  M=0.333 N=2.46 TT=288n )
*SRC=1N4934;DI_1N4934;Diodes;Si;  100V  1.00A  200ns   Diodes Inc. Fast Rectifier
.MODEL DI_1N4934 D  ( IS=830n RS=34.0m BV=100 IBV=5.00u
+ CJO=26.5p  M=0.333 N=2.46 TT=288n )
*SRC=1N4935;DI_1N4935;Diodes;Si;  200V  1.00A  200ns   Diodes Inc. Fast Rectifier
.MODEL DI_1N4935 D  ( IS=830n RS=34.0m BV=200 IBV=5.00u
+ CJO=26.5p  M=0.333 N=2.46 TT=288n )
*SRC=1N4936;DI_1N4936;Diodes;Si;  400V  1.00A  200ns   Diodes Inc. Fast Rectifier
.MODEL DI_1N4936 D  ( IS=830n RS=34.0m BV=400 IBV=5.00u
+ CJO=26.5p  M=0.333 N=2.46 TT=288n )
*SRC=1N4937;DI_1N4937;Diodes;Si;  600V  1.00A  200ns   Diodes Inc. Fast Rectifier
.MODEL DI_1N4937 D  ( IS=830n RS=34.0m BV=600 IBV=5.00u
+ CJO=26.5p  M=0.333 N=2.46 TT=288n )
*SRC=1N5400;DI_1N5400;Diodes;Si;  50.0V  3.00A  3.00us   Diodes Inc. Standard Rectifier
.MODEL DI_1N5400 D  ( IS=63.0n RS=14.1m BV=50.0 IBV=10.0u
+ CJO=125p  M=0.333 N=1.70 TT=4.32u )
*SRC=1N5401;DI_1N5401;Diodes;Si;  100V  3.00A  3.00us   Diodes Inc. Standard Rectifier
.MODEL DI_1N5401 D  ( IS=63.0n RS=14.1m BV=100 IBV=10.0u
+ CJO=125p  M=0.333 N=1.70 TT=4.32u )
*SRC=1N5402;DI_1N5402;Diodes;Si;  200V  3.00A  3.00us   Diodes Inc. Standard Rectifier
.MODEL DI_1N5402 D  ( IS=63.0n RS=14.1m BV=200 IBV=10.0u
+ CJO=125p  M=0.333 N=1.70 TT=4.32u )
*SRC=1N5404;DI_1N5404;Diodes;Si;  400V  3.00A  3.00us   Diodes Inc. Standard Rectifier
.MODEL DI_1N5404 D  ( IS=63.0n RS=14.1m BV=400 IBV=10.0u
+ CJO=125p  M=0.333 N=1.70 TT=4.32u )
*SRC=1N5406;DI_1N5406;Diodes;Si;  600V  3.00A  3.00us   Diodes Inc. Standard Rectifier
.MODEL DI_1N5406 D  ( IS=63.0n RS=14.1m BV=600 IBV=10.0u
+ CJO=53.0p  M=0.333 N=1.70 TT=4.32u )
*SRC=1N5407;DI_1N5407;Diodes;Si;  800V  3.00A  3.00us   Diodes Inc. Standard Rectifier
.MODEL DI_1N5407 D  ( IS=63.0n RS=14.1m BV=800 IBV=10.0u
+ CJO=53.0p  M=0.333 N=1.70 TT=4.32u )
*SRC=1N5408;DI_1N5408;Diodes;Si;  1.00kV  3.00A  3.00us   Diodes Inc. Standard Rectifier
.MODEL DI_1N5408 D  ( IS=63.0n RS=14.1m BV=1.00k IBV=10.0u
+ CJO=53.0p  M=0.333 N=1.70 TT=4.32u )
*SRC=1N5711WS;DI_1N5711WS;Diodes;Si;  70.0V  15.0mA  1.00ns   Diodes Inc.
.MODEL DI_1N5711WS D  ( IS=315n RS=2.80 BV=70.0 IBV=10.0u
+ CJO=2.00p  M=0.333 N=2.03 TT=1.44n )
*SRC=1N5817;DI_1N5817;Diodes;Si;  20.0V  1.00A  3.00us   Diodes Inc. Schottky Barrier Rectifier
.MODEL DI_1N5817 D  ( IS=870u RS=81.3m BV=20.0 IBV=1.00m
+ CJO=203p  M=0.333 N=1.81 TT=4.32u )
*SRC=1N5818;DI_1N5818;Diodes;Si;  30.0V  1.00A  3.00us   Diodes Inc. Schottky Barrier Rectifier
.MODEL DI_1N5818 D  ( IS=263u RS=73.1m BV=30.0 IBV=1.00m
+ CJO=203p  M=0.333 N=1.90 TT=4.32u )
*SRC=1N5819;DI_1N5819;Diodes;Si;  40.0V  1.00A  3.00us   Diodes Inc. Schottky Barrier Rectifier
.MODEL DI_1N5819 D  ( IS=390n RS=0.115 BV=40.0 IBV=1.00m
+ CJO=203p  M=0.333 N=1.70 TT=4.32u )
*SRC=1N5819HW;DI_1N5819HW;Diodes;Si;  40.0V  1.00A  5.00ns   Diodes Inc. Schottky
.MODEL DI_1N5819HW D  ( IS=191u RS=42.0m BV=40.0 IBV=1.00m
+ CJO=239p  M=0.333 N=1.70 TT=7.20n )
*SRC=1N6263W;DI_1N6263W;Diodes;Si;  60.0V  15.0mA  1.00ns   Diodes Inc. Schottky
.MODEL DI_1N6263W D  ( IS=1.82u RS=2.80 BV=60.0 IBV=200n
+ CJO=2.65p  M=0.333 N=1.70 TT=1.44n )
***3.0SMCJ22A*
*DIODES_INC_SPICE_MODEL
*ORIGIN=DZSL_DPG
*SIMULATOR=PSPICE
*DATE=09/10/2009
*VERSION=1
*PIN_ORDER         C A
.SUBCKT 30SMCJ22A 1 2
D1 2 11  Dmod1
L1 1 11 5E-9
.MODEL Dmod1 D (IS=1E-12 N=1.1 RS=0.01 TRS1=5E-4 CJO=5950E-12 VJ=0.51
+ M=0.34 BV=25.3 IBV=100E-6 TBV1=8E-4)
.ENDS 30SMCJ22A
***3.0SMCJ28A*
*DIODES_INC_SPICE_MODEL
*ORIGIN=DZSL_DPG_SU
*SIMULATOR=PSPICE
*DATE=1/04/2014
*VERSION=1
.model 30SMCJ28A D(IS=.1u RS=0.1 CJO=1800p M=0.5 VJ=0.4 ISR=.008u N=1.05 IKF=1m
+ BV=30 NBV=20 IBV=10u TT=40n EG=.84 TRS1=.1m)
***3.0SMCJ30A*
*DIODES_INC_SPICE_MODEL
*ORIGIN=DZSL_DPG_SU
*SIMULATOR=PSPICE
*DATE=1/30/2015
*VERSION=1
.model 3_0SMCJ30A D(IS=.1u RS=0.15 CJO=17000p M=1 VJ=0.4 ISR=.008u N=1.05 IKF=1m BV=32 NBV=10 IBV=10u TT=4n EG=.84 TRS1=.1m)
*SRC=6A05;DI_6A05;Diodes;Si;  50.0V  6.00A  2.00us   Diodes Inc.
.MODEL DI_6A05 D  ( IS=52.4n RS=7.00m BV=50.0 IBV=10.0u
+ CJO=60.0p  M=0.333 N=1.70 TT=2.88u )
*SRC=6A1;DI_6A1;Diodes;Si;  100V  6.00A  2.00us   Diodes Inc.
.MODEL DI_6A1 D  ( IS=52.4n RS=7.00m BV=100 IBV=10.0u
+ CJO=60.0p  M=0.333 N=1.70 TT=2.88u )
*SRC=6A10;DI_6A10;Diodes;Si;  1.00kV  6.00A  2.00us   Diodes Inc.
.MODEL DI_6A10 D  ( IS=52.4n RS=7.00m BV=1.00k IBV=10.0u
+ CJO=60.0p  M=0.333 N=1.70 TT=2.88u )
*SRC=6A2;DI_6A2;Diodes;Si;  200V  6.00A  2.00us   Diodes Inc.
.MODEL DI_6A2 D  ( IS=52.4n RS=7.00m BV=200 IBV=10.0u
+ CJO=60.0p  M=0.333 N=1.70 TT=2.88u )
*SRC=6A4;DI_6A4;Diodes;Si;  400V  6.00A  2.00us   Diodes Inc.
.MODEL DI_6A4 D  ( IS=52.4n RS=7.00m BV=400 IBV=10.0u
+ CJO=60.0p  M=0.333 N=1.70 TT=2.88u )
*SRC=6A6;DI_6A6;Diodes;Si;  600V  6.00A  2.00us   Diodes Inc.
.MODEL DI_6A6 D  ( IS=52.4n RS=7.00m BV=600 IBV=10.0u
+ CJO=60.0p  M=0.333 N=1.70 TT=2.88u )
*SRC=6A8;DI_6A8;Diodes;Si;  800V  6.00A  2.00us   Diodes Inc.
.MODEL DI_6A8 D  ( IS=52.4n RS=7.00m BV=800 IBV=10.0u
+ CJO=60.0p  M=0.333 N=1.70 TT=2.88u )
*DIODES_INC_SPICE_MODEL_DA1201Y
*ORIGIN=DZSL_DPG_SU
*SIMULATOR=PSPICE
*DATE=06/07/2012
*VERSION=1
.MODEL DA1201Y PNP IS=1.6E-13 NF=1 BF=210 VAF=175 ISE=3E-14 IKF=4.2
+ NE=1.4 BR=12 VAR=5.15 ISC=1E-13 NC=1.08 IKR=0.7 RC=0.013 RB=0.2 RE=0.016
+ QUASIMOD=1 RCO=4 GAMMA=1.4E-8 CJC=42E-12 MJC=0.32 VJC=0.44 CJE=237E-12
+ MJE=0.44 VJE=0.85 TF=0.95E-9 TR=22E-8 TRC1=.005 TRB1=.005 TRE1=.005 XTB=1.4
*SRC=2DA1774R;DI_2DA1774R;BJTs PNP; Si;  50.0V  0.150A  250MHz   Diodes Inc. Bipolar Transistor
.MODEL DI_2DA1774R  PNP (IS=15.2f NF=1.00 BF=523 VAF=127
+ IKF=54.7m ISE=3.88p NE=2.00 BR=4.00 NR=1.00
+ VAR=24.0 IKR=0.135 RE=0.710 RB=2.84 RC=0.284
+ XTB=1.5 CJE=42.6p VJE=1.10 MJE=0.500 CJC=13.7p VJC=0.300
+ MJC=0.300 TF=453p TR=96.4n EG=1.12 )
* 2DA1797
*DIODES_INC_SPICE_MODEL
*ORIGIN=DZSL_DPG
*SIMULATOR=PSPICE
*DATE=08/01/2009
*VERSION=1
.MODEL 2DA1797 PNP IS=2.715E-13 BF=170 VAF=70 NF=1.004 IKF=2.75 ISE=1E-13
+ NE=1.535 BR=23 VAR=40 NR=1.005 IKR=.55 ISC=5.15E-14 NC=1.13 RB=.07
+ RE=.065 RC=.085 CJE=360E-12 TF=.94E-9 CJC=90E-12 TR=60E-9 VJC=.705
+ MJC=.46
*DIODES_INC_SPICE_MODEL_2DA1971
*ORIGIN=DZSL_DPG
*SIMULATOR=PSPICE
*DATE=09/10/2012
*VERSION=2
.MODEL 2DA1971 PNP  IS =1.305E-13 NF =1.0004 BF =150 VAF=350
+ISE=7.5E-13 NE =1.5 RCO=20 GAMMA=2.5E-8 QUASIMOD=1 NR =1
+ISC=2E-13 NC =1.8 VAR=30  BR =2.5 RB =.1 RE =.01 RC =.01
+CJC=58E-12 MJC=.56 VJC=.775 CJE=404E-12  TF =1E-9 TR =1200E-9
+XTB=1.7
*SRC=2DB1132R;DI_2DB1132R;BJTs PNP; Si;  32.0V  1.00A  200MHz    -
.MODEL DI_2DB1132R  NPN (IS=3.90f NF=1.00 BF=302 VAF=102
+ IKF=0.989 ISE=6.63f NE=2.00 BR=4.00 NR=1.00
+ VAR=20.0 IKR=1.50 RE=96.5m RB=0.386 RC=38.6m
+ XTB=1.5 CJE=127p VJE=1.10 MJE=0.500 CJC=32.4p VJC=0.300
+ MJC=0.300 TF=741p TR=123n EG=1.12 )
*2DB1182Q
*SIMULATOR=SIMETRIX
*ORIGIN=DZSL_DPG_SU
*DATE=6Nov2012
*VERSION=1
.MODEL 2DB1182Q  PNP (IS=24E-14 NF=1.00 BF=200 ISE=10E-15 NE=1.28 VAF=127
+ IKF=3.34 BR=16.00 NR=1.00 ISC=30E-15 NC=1
+ VAR=20.0 IKR=5.25 RE=33.2m RB=0.133 RC=33.3m
+ XTB=1.5 CJE=411p VJE=.75 MJE=0.37 CJC=93.24p VJC=0.500
+ MJC=0.3300 TF=1.27n TR=230n EG=1.2 XTI=3)
* 2DB1184Q
*DIODES_INC_SPICE_MODEL 2DB1184Q
*SIMULATOR=SIMETRIX
*ORIGIN=DZSL_DPG_SU
*DATE=29Nov2012
*VERSION=1
.MODEL 2DB1184Q  PNP (IS=24E-14 NF=1.00 BF=200 ISE=10E-15 NE=1.28 VAF=127
+ IKF=3.34 BR=16.00 NR=1.00 ISC=30E-15 NC=1
+ VAR=20.0 IKR=5.25 RE=33.2m RB=0.133 RC=33.3m
+ XTB=1.5 CJE=411p VJE=.75 MJE=0.37 CJC=93.24p VJC=0.500
+ MJC=0.3300 TF=1.27n TR=230n EG=1.2 XTI=3)
* 2DB1694
*DIODES_INC_SPICE_MODEL
*ORIGIN=DZSL_DPG
*SIMULATOR=PSPICE
*DATE=08/01/2009
*VERSION=1
.MODEL 2DB1694 PNP IS=2.817E-13 BF=550 IKF=0.63 VAF=28.4
+ ISE=4.76E-14 NE=1.492 BR=42 IKR=0.293 VAR=10.21 ISC=2.7E-14
+ NC=1.124 RB=0.173 RE=0.171 RC=0.089 CJC=28.5E-12 MJC=0.506
+ VJC=0.843 CJE=92E-12 MJE=0.524 VJE=1.021 TF=0.8E-9 TR=20E-9
* 2DB1713
*DIODES_INC_SPICE_MODEL
*ORIGIN=DZSL_DPG_IM
*SIMULATOR=PSPICE
*DATE=17Jun2013
*VERSION=1
.MODEL 2DB1713 PNP IS=1.252E-12 NF=1.0119 BF=770 IKF=2.6 VAF=11
+ISE=1.3185E-13 NE=1.4832 NR=1.0047 BR=350 IKR=0.32 VAR=10.5
+ISC=5.2648E-14 NC=1.186 RB=0.053 RE=0.031 RC=0.044 CJC=137E-12
+MJC=0.34 VJC=0.275 CJE=280E-12 TF=0.75E-9 TR=2.3E-9
* 2DB1714
*DIODES_INC_SPICE_MODEL
*ORIGIN=DZSL_DPG
*SIMULATOR=PSPICE
*DATE=09/01/2009
*VERSION=1
.MODEL 2DB1714 PNP IS=4E-13 NF=1 BF=470 IKF=3.5 VAF=23 ISE=10E-14
+ NE=1.49 NR=1 BR=97 IKR=1 VAR=4.5 ISC=7.5e-14 NC=1.2 RE=0.014 RB=0.12
+ RC=0.0111 RCO=0.88 GAMMA=0.6E-9 CJC=58E-12 MJC=0.41 VJC=0.62 CJE=183E-12
+ MJE=0.5 VJE=0.95 TF=3.9E-10 TR=7.8e-9 XTB=1.5 TRE1=0.003 TRB1=0.003
+ TRC1=0.003 QUASIMOD=1
*SRC=2DC2412R;DI_2DC2412R;BJTs NPN; Si;  50.0V  0.150A  200MHz   Diodes Inc. Bipolar Transistor
.MODEL DI_2DC2412R  NPN (IS=15.5f NF=1.00 BF=524 VAF=127
+ IKF=54.7m ISE=3.90p NE=2.00 BR=4.00 NR=1.00
+ VAR=28.0 IKR=0.135 RE=0.290 RB=1.16 RC=0.116
+ XTB=1.5 CJE=22.7p VJE=1.10 MJE=0.500 CJC=7.34p VJC=0.300
+ MJC=0.300 TF=698p TR=121n EG=1.12 )
*SRC=2DC4617QLP;DI_2DC4617QLP;BJTs NPN; Si;  50.0V  0.100A  200MHz
.MODEL DI_2DC4617QLP  NPN (IS=1.21f NF=1.00 BF=202 VAF=127
+ IKF=98.0m ISE=5.55f NE=2.00 BR=4.00 NR=1.00
+ VAR=20.0 IKR=0.150 RE=0.575 RB=2.30 RC=0.230
+ XTB=1.5 CJE=15.6p VJE=1.10 MJE=0.500 CJC=6.12p VJC=0.300
+ MJC=0.300 TF=765p TR=126n EG=1.12 )
*SRC=2DC4617R;DI_2DC4617R;BJTs NPN; Si;  50.0V  0.150A  200MHz   Diodes Inc. Bipolar Transistor
.MODEL DI_2DC4617R  NPN (IS=15.5f NF=1.00 BF=524 VAF=127
+ IKF=54.7m ISE=3.90p NE=2.00 BR=4.00 NR=1.00
+ VAR=28.0 IKR=0.135 RE=0.290 RB=1.16 RC=0.116
+ XTB=1.5 CJE=22.7p VJE=1.10 MJE=0.500 CJC=7.34p VJC=0.300
+ MJC=0.300 TF=698p TR=121n EG=1.12 )
* 2DC4672
*DIODES_INC_SPICE_MODEL
*ORIGIN=DZSL_DPG
*SIMULATOR=PSPICE
*DATE=09/01/2009
*VERSION=1
.MODEL 2DC4672 NPN IS=2.218E-13 NF=.9956 BF=230 IKF=2 VAF=100 ISE=2.9E-14
+ NE=1.35 NR=.995 BR=56 IKR=1 VAR=30 ISC=2.971E-13 NC=1.321 RB=.04
+ RE=.075 RC=.069 CJC=51E-12 MJC=.42 VJC=.595 CJE=318E-12 TF=.77E-9
+ TR=27E-9
* 2DD1664R
*DIODES_INC_SPICE_MODEL 2DD1664R
*ORIGIN=DZSL_DPG_SU
*SIMULATOR=PSPICE
*DATE=14/07/2014
*VERSION=1
.MODEL DD1664R NPN IS=150E-15 NF=1 BF=224
+ ISE=1E-15 NE=1.35 NR=1 BR=28 ISC=6E-14 IKF=5 NK=.52 VAF=30
+ NC=1.3 RB=0.5 RE=0.1 RC=0.134 QUASIMOD=1 RCO=1 GAMMA=50E-11 VO=10
+ CJC=36.5E-12 MJC=0.36 VJC=0.55 CJE=139.4E-12 MJE=0.36 VJE=0.7
+ TF=1.3E-9 TR=16E-6 TRC1=.004 TRB1=.004 TRE1=.004 XTB=1.2
*QUASIMOD=1 RCO=80 GAMMA=4E-7  IKR=0.7 VAR=64
*SRC=2DD1766Q;DI_2DD1766Q;BJTs NPN; Si;  32.0V  2.00A  250MHz    -
.MODEL DI_2DD1766Q  NPN (IS=6.65f NF=1.00 BF=201 VAF=102
+ IKF=2.97 ISE=13.0f NE=2.00 BR=4.00 NR=1.00
+ VAR=20.0 IKR=4.50 RE=68.7m RB=0.275 RC=27.5m
+ XTB=1.5 CJE=218p VJE=1.10 MJE=0.500 CJC=41.4p VJC=0.300
+ MJC=0.300 TF=538p TR=101n EG=1.12 )
* 2DD2652
*DIODES_INC_SPICE_MODEL
*ORIGIN=DZSL_DPG
*SIMULATOR=PSPICE
*DATE=09/01/2009
*VERSION=1
.MODEL 2DD2652  NPN IS=2.66E-13 BF=550 IKF=2.25 VAF=34.6
+ ISE=5.7E-14 NE=1.425 BR=280 IKR=0.9 VAR=12.25
+ ISC=2.76E-13 NC=1.46 RB=0.22 RE=0.055 RC=0.038
+ CJC=34.2E-12 MJC=0.298 VJC=0.441 CJE=103.5E-12
+ MJE=0.357 VJE=0.7042 TF=1.12E-9 TR=2.15E-9
* 2DD2656
*DIODES_INC_SPICE_MODEL
*ORIGIN=DZSL_DPG
*SIMULATOR=PSPICE
*DATE=08/01/2009
*VERSION=1
.MODEL 2DD2656 NPN IS=2.61E-13 BF=550 IKF=0.99 VAF=84
+ ISE=7.17E-14 NE=1.4148 BR=110 IKR=0.63 VAR=51 ISC=2.25E-12
+ NC=1.45 RB=0.093 RE=0.073 RC=0.083 CJC=18E-12 MJC=0.371
+ VJC=0.435 CJE=97.7E-12 TF=0.78E-9 TR=9E-9
* 2DD2661
*DIODES_INC_SPICE_MODEL
*ORIGIN=DZSL_DPG
*SIMULATOR=PSPICE
*DATE=08/01/2009
*VERSION=1
.MODEL 2DD2661  NPN IS=5.92E-13 BF=500 IKF=5 VAF=34.6
+ ISE=1.27E-13 NE=1.425 NR=1 BR=280 IKR=2 VAR=12.25
+ ISC=6.138E-13 NC=1.46 RB=0.1 RE=0.025 RC=0.017
+ CJC=76E-12 MJC=0.2981 VJC=0.4414 CJE=230E-12
+ MJE=0.3569 VJE=0.7042 TF=1.12E-9 TR=2.15E-9
* 2DD2678
*DIODES_INC_SPICE_MODEL
*ORIGIN=DZSL_DPG
*SIMULATOR=PSPICE
*DATE=08/01/2009
*VERSION=1
.MODEL 2DD2678  NPN IS=5.92E-13 BF=500 IKF=5 VAF=34.6
+ ISE=1.27E-13 NE=1.425 NR=1 BR=280 IKR=2 VAR=12.25
+ ISC=6.138E-13 NC=1.46 RB=0.1 RE=0.025 RC=0.017
+ CJC=76E-12 MJC=0.2981 VJC=0.4414 CJE=230E-12
+ MJE=0.3569 VJE=0.7042 TF=1.12E-9 TR=2.15E-9
* 2DD2679
*DIODES_INC_SPICE_MODEL
*ORIGIN=DZSL_DPG
*SIMULATOR=PSPICE
*DATE=09/01/2009
*VERSION=1
.MODEL 2DD2679 NPN IS=5.1E-13 BF=480 NF=1 VAF=99 IKF=3.3 ISE=1.2E-13
+ NE=1.49 BR=65 NR=1 VAR=24 IKR=1 ISC=1.1E-13 NC=1.31 RE=0.0115 RB=0.15 RC=0.012
+ CJE=192E-12 VJE=0.75 MJE=0.38 CJC=35E-12 VJC=0.47 MJC=0.34 TF=0.62E-9 TR=20E-9
+ RCO=1.9 GAMMA=1E-8 QUASIMOD=1 XTB=1.35 TRE1=0.005 TRB1=0.005 TRC1=0.005
*SRC=BC847A;DI_BC847A;BJTs NPN; Si;  45.0V  0.100A  300MHz
.MODEL DI_BC847A  NPN (IS=10.2f NF=1.00 BF=301 VAF=121
+ IKF=60.7m ISE=5.82p NE=2.00 BR=4.00 NR=1.00
+ VAR=24.0 IKR=0.150 RE=0.915 RB=3.66 RC=0.366
+ XTB=1.5 CJE=26.8p VJE=1.10 MJE=0.500 CJC=8.67p VJC=0.300 MJC=0.300
+ TF=427p TR=50.3n EG=1.12 )
*SRC=BC847AT;DI_BC847AT;BJTs NPN; Si;  45.0V  0.100A  300MHz
.MODEL DI_BC847AT  NPN (IS=9.98f NF=1.00 BF=301 VAF=121
+ IKF=60.7m ISE=5.75p NE=2.00 BR=4.00 NR=1.00
+ VAR=24.0 IKR=0.150 RE=0.815 RB=3.26 RC=0.326
+ XTB=1.5 CJE=26.8p VJE=1.10 MJE=0.500 CJC=13.0p VJC=0.300 MJC=0.300
+ TF=423p TR=50.3n EG=1.12 )
*SRC=BC847AW;DI_BC847AW;BJTs NPN; Si;  45.0V  0.100A  300MHz
.MODEL DI_BC847AW  NPN (IS=10.2f NF=1.00 BF=301 VAF=121
+ IKF=60.7m ISE=5.82p NE=2.00 BR=4.00 NR=1.00
+ VAR=24.0 IKR=0.150 RE=0.915 RB=3.66 RC=0.366
+ XTB=1.5 CJE=26.8p VJE=1.10 MJE=0.500 CJC=8.67p VJC=0.300 MJC=0.300
+ TF=427p TR=50.3n EG=1.12 )
*SRC=BC847B;DI_BC847B;BJTs NPN; Si;  45.0V  0.100A  300MHz   D
.MODEL DI_BC847B  NPN (IS=3.75f NF=1.00 BF=1.61k VAF=121
+ IKF=8.79m ISE=8.38p NE=2.00 BR=4.00 NR=1.00
+ VAR=24.0 IKR=90.0m RE=0.765 RB=3.06 RC=0.306
+ XTB=1.5 CJE=13.3p VJE=1.10 MJE=0.500 CJC=8.67p VJC=0.300
+ MJC=0.300 TF=520p TR=78.9n EG=1.12 )
*DIODES_INC_SPICE_MODEL BC847BFA
*SIMULATOR=SIMETRIX
*ORIGIN=DZSL_DPG_IM
*DATE=10Jul2013
*VERSION=1.0
.MODEL BC847BFA  NPN (IS=6E-15 NF=.99 BF=350 ISE=400E-18 NE=1.15 BR=1.8
+ NR=.97 NC=1.1 ISC=10E-15 RE=0.15 RB=4 RC=0.2 CJE=9p VJE=.7 MJE=0.3
+ CJC=3.146p VJC=0.500 MJC=0.2200 VAF=40 IKF=48m VAR=24.0 IKR=90.0m)
*SRC=BC857A;DI_BC857A;BJTs PNP; Si;  45.0V  0.100A  250MHz   Diodes Inc. BJTs
.MODEL DI_BC857A  PNP (IS=10.2f NF=1.00 BF=342 VAF=121
+ IKF=72.9m ISE=5.59p NE=2.00 BR=4.00 NR=1.00
+ VAR=20.0 IKR=0.180 RE=0.715 RB=2.86 RC=0.286
+ XTB=1.5 CJE=13.3p VJE=1.10 MJE=0.500 CJC=7.80p VJC=0.300
+ MJC=0.300 TF=581p TR=97.8n EG=1.12 )
*SRC=BC857AT;DI_BC857AT;BJTs PNP; Si;  45.0V  0.100A  250MHz   Diodes Inc. BJTs
.MODEL DI_BC857AT  PNP (IS=10.2f NF=1.00 BF=342 VAF=121
+ IKF=72.9m ISE=5.59p NE=2.00 BR=4.00 NR=1.00
+ VAR=20.0 IKR=0.180 RE=0.715 RB=2.86 RC=0.286
+ XTB=1.5 CJE=37.6p VJE=1.10 MJE=0.500 CJC=12.1p VJC=0.300
+ MJC=0.300 TF=488p TR=97.8n EG=1.12 )
*SRC=BC857AW;DI_BC857AW;BJTs PNP; Si;  45.0V  0.100A  250MHz   Diodes Inc. BJTs
.MODEL DI_BC857AW  PNP (IS=10.2f NF=1.00 BF=342 VAF=121
+ IKF=72.9m ISE=5.59p NE=2.00 BR=4.00 NR=1.00
+ VAR=20.0 IKR=0.180 RE=0.715 RB=2.86 RC=0.286
+ XTB=1.5 CJE=13.3p VJE=1.10 MJE=0.500 CJC=7.80p VJC=0.300
+ MJC=0.300 TF=581p TR=97.8n EG=1.12 )
*SRC=BC857B;DI_BC857B;BJTs PNP; Si;  45.0V  0.100A  200MHz   Diodes, Inc. transistor
.MODEL DI_BC857B  PNP (IS=5.51f NF=1.00 BF=424 VAF=121
+ IKF=36.4m ISE=2.35p NE=2.00 BR=4.00 NR=1.00
+ VAR=20.0 IKR=90.0m RE=0.765 RB=3.06 RC=0.306
+ XTB=1.5 CJE=26.9p VJE=1.10 MJE=0.500 CJC=8.67p VJC=0.300
+ MJC=0.300 TF=700p TR=121n EG=1.12 )
*DIODES_INC_SPICE_MODEL BC857BFA
*SIMULATOR=SIMETRIX
*ORIGIN=DZSL_DPG_IM
*DATE=10Jul2013
*VERSION=1.0
.MODEL BC857BFA PNP (IS=10E-15 NF=1 BF=180 ISE=2E-15 NE=1.45 BR=4 ISC=3E-15
+ NC=1.05 NR=1 CJC=5.45E-12 MJC=0.33 VJC=0.59 CJE=7.53E-12 MJE=0.36
+ VJE=0.73 RC=.2 RE=200m VAF=5 IKF=70m XTB=1.3 NK=.7)
`;

    const GENERAL = `
.MODEL LED_RED D(IS=93.2p RS=42m N=3.73 BV=4 IBV=10u CJO=2.97p VJ=.75 M=.333 TT=4.32u)
.MODEL LED_YELLOW D(IS=1.0e-20 RS=3.5 N=2.2 BV=5 IBV=10u CJO=10p VJ=.75 M=.333)
.MODEL LED_GREEN D(IS=1.0e-22 RS=4.0 N=2.0 BV=5 IBV=10u CJO=12p VJ=.75 M=.333)
.MODEL LED_GREEN_HB D(IS=1.0e-24 RS=3.5 N=2.8 BV=5 IBV=10u CJO=15p VJ=.75 M=.333)
.MODEL LED_BLUE D(IS=1.0e-24 RS=3.0 N=2.9 BV=5 IBV=10u CJO=15p VJ=.75 M=.333)
.MODEL LED_WHITE D(IS=1.0e-25 RS=3.2 N=2.9 BV=5 IBV=10u CJO=18p VJ=.75 M=.333)
.MODEL LED_IR D(IS=1.0e-18 RS=1.5 N=1.5 BV=5 IBV=10u CJO=15p VJ=.75 M=.333)
.MODEL LED_WHITE_1W D(IS=1.0e-25 RS=0.8 N=2.8 BV=5 IBV=10u CJO=40p VJ=.75 M=.333)
.MODEL 1N4728A D(IS=1.0e-14 N=1.0 RS=0.5 CJO=450p BV=3.3 IBV=76m)
.MODEL 1N4733A D(IS=1.0e-14 N=1.0 RS=0.5 CJO=350p BV=5.1 IBV=49m)
.MODEL 1N4735A D(IS=1.0e-14 N=1.0 RS=0.5 CJO=280p BV=6.2 IBV=41m)
.MODEL 1N4739A D(IS=1.0e-14 N=1.0 RS=0.6 CJO=200p BV=9.1 IBV=28m)
.MODEL 1N4740A D(IS=1.0e-14 N=1.0 RS=0.6 CJO=180p BV=10.0 IBV=25m)
.MODEL 1N4742A D(IS=1.0e-14 N=1.0 RS=0.8 CJO=150p BV=12.0 IBV=21m)
.MODEL 1N4744A D(IS=1.0e-14 N=1.0 RS=1.0 CJO=120p BV=15.0 IBV=17m)
.MODEL 1N4746A D(IS=1.0e-14 N=1.0 RS=1.2 CJO=100p BV=18.0 IBV=14m)
.MODEL 1N4749A D(IS=1.0e-14 N=1.0 RS=1.8 CJO=80p  BV=24.0 IBV=10.5m)
.MODEL 1N5226B D(IS=1.0e-14 N=1.0 RS=1.0 CJO=250p BV=3.3 IBV=20m)
.MODEL 1N5228B D(IS=1.0e-14 N=1.0 RS=1.0 CJO=220p BV=3.9 IBV=20m)
.MODEL 1N5230B D(IS=1.0e-14 N=1.0 RS=1.0 CJO=200p BV=4.7 IBV=20m)
.MODEL 1N5231B D(IS=1.0e-14 N=1.0 RS=1.0 CJO=180p BV=5.1 IBV=20m)
.MODEL 1N5232B D(IS=1.0e-14 N=1.0 RS=1.0 CJO=160p BV=5.6 IBV=20m)
.MODEL 1N5239B D(IS=1.0e-14 N=1.0 RS=1.2 CJO=110p BV=9.1 IBV=14m)
.MODEL 1N5242B D(IS=1.0e-14 N=1.0 RS=1.5 CJO=85p  BV=12.0 IBV=10.5m)
.MODEL 1N5245B D(IS=1.0e-14 N=1.0 RS=2.0 CJO=70p  BV=15.0 IBV=8.5m)
.MODEL BZX55C3V3 D(IS=1.0e-14 N=1.0 RS=1.2 CJO=250p BV=3.3 IBV=5m)
.MODEL BZX55C4V7 D(IS=1.0e-14 N=1.0 RS=1.2 CJO=200p BV=4.7 IBV=5m)
.MODEL BZX55C5V1 D(IS=1.0e-14 N=1.0 RS=1.0 CJO=180p BV=5.1 IBV=5m)
.MODEL BZX55C6V2 D(IS=1.0e-14 N=1.0 RS=1.0 CJO=150p BV=6.2 IBV=5m)
.MODEL BZX55C12  D(IS=1.0e-14 N=1.0 RS=1.5 CJO=85p  BV=12.0 IBV=5m)
.MODEL BZX55C15  D(IS=1.0e-14 N=1.0 RS=2.0 CJO=70p  BV=15.0 IBV=5m)
.MODEL BZX84C3V3 D(IS=1.0e-14 N=1.0 RS=2.0 CJO=200p BV=3.3 IBV=5m)
.MODEL BZX84C5V1 D(IS=1.0e-14 N=1.0 RS=1.5 CJO=150p BV=5.1 IBV=5m)
.MODEL BZX84C12  D(IS=1.0e-14 N=1.0 RS=2.0 CJO=75p  BV=12.0 IBV=5m)
.MODEL BZX84C15  D(IS=1.0e-14 N=1.0 RS=2.5 CJO=60p  BV=15.0 IBV=5m)
.MODEL BZX84C24  D(IS=1.0e-14 N=1.0 RS=4.0 CJO=45p  BV=24.0 IBV=5m)
`;

    // The models in these texts: {name: {pairs: 'IS=1n N=2'}} or, for a subcircuit, {name: {lines: [...]}}.
    const written = {};
    [ZETEX, DIODES, GENERAL].forEach((text) => {
        const rest = text.replace(/^\.subckt\s+(\S+)[^]*?^\.ends.*$/gim, (lines, name) => {
            written[name] = {lines: lines.split('\n').filter((l) => !l.startsWith('*'))};
            return '';
        });
        const long = rest.replace(/^\*.*$/gm, '').replace(/\s*\n\+/g, ' ');
        long.replace(/^\.model\s+(\S+)\s+[a-z]+\s*(.*)$/gim, (line, name, values) => {
            written[name] = {pairs: values.replace(/[()]/g, ' ').replace(/\s*=\s*/g, '=').trim().replace(/\s+/g, ' ')};
        });
    });

    const grouped = (group, rows) => rows.map((row) => row.concat(group));
    // The parts of a type: [part number, name in the texts above, what it is like, group in the menu]. The numbers for transistors
    // are what the model gives: current gain at 2 V, resistance at 10 mA and 10 V at the gate. In the text 2DB1132R is an NPN
    // type, but its first line says PNP, and that is what the transistor is. An LED has the voltage that its model gives at this
    // current, and a Zener diode the voltage BV of the model at IBV.
    const PARTS = {
        D: [
            ...grouped('Rectifier', [
                ['1N4001', 'DI_1N4001', '50 V, 1 A'],
                ['1N4002', 'DI_1N4002', '100 V, 1 A'],
                ['1N4003', 'DI_1N4003', '200 V, 1 A'],
                ['1N4004', 'DI_1N4004', '400 V, 1 A'],
                ['1N4005', 'DI_1N4005', '600 V, 1 A'],
                ['1N4006', 'DI_1N4006', '800 V, 1 A'],
                ['1N4007', 'DI_1N4007', '1 kV, 1 A'],
                ['1N4001G', 'DI_1N4001G', '50 V, 1 A'],
                ['1N4002G', 'DI_1N4002G', '100 V, 1 A'],
                ['1N4003G', 'DI_1N4003G', '200 V, 1 A'],
                ['1N4004G', 'DI_1N4004G', '400 V, 1 A'],
                ['1N4005G', 'DI_1N4005G', '600 V, 1 A'],
                ['1N4006G', 'DI_1N4006G', '800 V, 1 A'],
                ['1N4007G', 'DI_1N4007G', '1 kV, 1 A'],
                ['1N5400', 'DI_1N5400', '50 V, 3 A'],
                ['1N5401', 'DI_1N5401', '100 V, 3 A'],
                ['1N5402', 'DI_1N5402', '200 V, 3 A'],
                ['1N5404', 'DI_1N5404', '400 V, 3 A'],
                ['1N5406', 'DI_1N5406', '600 V, 3 A'],
                ['1N5407', 'DI_1N5407', '800 V, 3 A'],
                ['1N5408', 'DI_1N5408', '1 kV, 3 A'],
                ['6A05', 'DI_6A05', '50 V, 6 A'],
                ['6A1', 'DI_6A1', '100 V, 6 A'],
                ['6A2', 'DI_6A2', '200 V, 6 A'],
                ['6A4', 'DI_6A4', '400 V, 6 A'],
                ['6A6', 'DI_6A6', '600 V, 6 A'],
                ['6A8', 'DI_6A8', '800 V, 6 A'],
                ['6A10', 'DI_6A10', '1 kV, 6 A'],
                ['10A01', 'DI_10A01', '50 V, 10 A'],
                ['10A02', 'DI_10A02', '100 V, 10 A'],
                ['10A03', 'DI_10A03', '200 V, 10 A'],
                ['10A04', 'DI_10A04', '400 V, 10 A'],
                ['10A05', 'DI_10A05', '600 V, 10 A'],
                ['10A06', 'DI_10A06', '800 V, 10 A'],
                ['10A07', 'DI_10A07', '1 kV, 10 A'],
            ]),
            ...grouped('Fast', [
                ['1N4933', 'DI_1N4933', '50 V, 1 A'],
                ['1N4934', 'DI_1N4934', '100 V, 1 A'],
                ['1N4935', 'DI_1N4935', '200 V, 1 A'],
                ['1N4936', 'DI_1N4936', '400 V, 1 A'],
                ['1N4937', 'DI_1N4937', '600 V, 1 A'],
            ]),
            ...grouped('Switching', [
                ['1N4148W', '1N4148W', '75 V, 0.3 A'],
                ['1N4148WS', '1N4148WS', '75 V, 0.3 A'],
                ['1N4148WT', 'DI_1N4148WT', '80 V, 0.125 A'],
                ['1N4448HLP', 'DI_1N4448HLP', '80 V, 0.25 A'],
                ['1N4448HWS', 'DI_1N4448HWS', '80 V, 0.5 A'],
                ['1N4448HWT', 'DI_1N4448HWT', '80 V, 0.25 A'],
                ['1N4448W', 'DI_1N4448W', '75 V, 0.25 A'],
                ['1N4448WS', 'DI_1N4448WS', '75 V, 0.5 A'],
            ]),
            ...grouped('Schottky', [
                ['1N5711WS', 'DI_1N5711WS', '70 V, 15 mA'],
                ['1N5817', 'DI_1N5817', '20 V, 1 A'],
                ['1N5818', 'DI_1N5818', '30 V, 1 A'],
                ['1N5819', 'DI_1N5819', '40 V, 1 A'],
                ['1N5819HW', 'DI_1N5819HW', '40 V, 1 A'],
                ['1N6263W', 'DI_1N6263W', '60 V, 15 mA'],
            ]),
            ...grouped('Tvs', [
                ['3.0SMCJ22A', '30SMCJ22A', 'VBR 25.3 V'],
                ['3.0SMCJ28A', '30SMCJ28A', 'VBR 30 V'],
                ['3.0SMCJ30A', '3_0SMCJ30A', 'VBR 32 V'],
            ]),
        ],
        LED: [
            ...grouped('LED', [
                ['LED_RED', 'LED_RED', '1.85 V (20 mA)'],
                ['LED_YELLOW', 'LED_YELLOW', '2.47 V (20 mA)'],
                ['LED_GREEN', 'LED_GREEN', '2.50 V (20 mA)'],
                ['LED_GREEN_HB', 'LED_GREEN_HB', '3.79 V (20 mA)'],
                ['LED_BLUE', 'LED_BLUE', '3.91 V (20 mA)'],
                ['LED_WHITE', 'LED_WHITE', '4.09 V (20 mA)'],
                ['LED_IR', 'LED_IR', '1.49 V (20 mA)'],
                ['LED_WHITE_1W', 'LED_WHITE_1W', '4.37 V (350 mA)'],
            ]),
        ],
        ZENER: [
            ...grouped('1N47xxA, 1 W', [
                ['1N4728A', '1N4728A', '3.3 V (76 mA)'],
                ['1N4733A', '1N4733A', '5.1 V (49 mA)'],
                ['1N4735A', '1N4735A', '6.2 V (41 mA)'],
                ['1N4739A', '1N4739A', '9.1 V (28 mA)'],
                ['1N4740A', '1N4740A', '10 V (25 mA)'],
                ['1N4742A', '1N4742A', '12 V (21 mA)'],
                ['1N4744A', '1N4744A', '15 V (17 mA)'],
                ['1N4746A', '1N4746A', '18 V (14 mA)'],
                ['1N4749A', '1N4749A', '24 V (10.5 mA)'],
            ]),
            ...grouped('1N52xxB, 0.5 W', [
                ['1N5226B', '1N5226B', '3.3 V (20 mA)'],
                ['1N5228B', '1N5228B', '3.9 V (20 mA)'],
                ['1N5230B', '1N5230B', '4.7 V (20 mA)'],
                ['1N5231B', '1N5231B', '5.1 V (20 mA)'],
                ['1N5232B', '1N5232B', '5.6 V (20 mA)'],
                ['1N5239B', '1N5239B', '9.1 V (14 mA)'],
                ['1N5242B', '1N5242B', '12 V (10.5 mA)'],
                ['1N5245B', '1N5245B', '15 V (8.5 mA)'],
            ]),
            ...grouped('BZX55C, 0.5 W', [
                ['BZX55C3V3', 'BZX55C3V3', '3.3 V (5 mA)'],
                ['BZX55C4V7', 'BZX55C4V7', '4.7 V (5 mA)'],
                ['BZX55C5V1', 'BZX55C5V1', '5.1 V (5 mA)'],
                ['BZX55C6V2', 'BZX55C6V2', '6.2 V (5 mA)'],
                ['BZX55C12', 'BZX55C12', '12 V (5 mA)'],
                ['BZX55C15', 'BZX55C15', '15 V (5 mA)'],
            ]),
            ...grouped('BZX84C, 0.25 W', [
                ['BZX84C3V3', 'BZX84C3V3', '3.3 V (5 mA)'],
                ['BZX84C5V1', 'BZX84C5V1', '5.1 V (5 mA)'],
                ['BZX84C12', 'BZX84C12', '12 V (5 mA)'],
                ['BZX84C15', 'BZX84C15', '15 V (5 mA)'],
                ['BZX84C24', 'BZX84C24', '24 V (5 mA)'],
            ]),
        ],
        NPN: [
            ['BC847A', 'DI_BC847A', 'hFE 209 (2 mA)'],
            ['BC847AT', 'DI_BC847AT', 'hFE 209 (2 mA)'],
            ['BC847AW', 'DI_BC847AW', 'hFE 209 (2 mA)'],
            ['BC847B', 'DI_BC847B', 'hFE 238 (2 mA)'],
            ['BC847BFA', 'BC847BFA', 'hFE 217 (2 mA)'],
            ['2DC2412R', 'DI_2DC2412R', 'hFE 369 (2 mA)'],
            ['2DC4617QLP', 'DI_2DC4617QLP', 'hFE 194 (2 mA)'],
            ['2DC4617R', 'DI_2DC4617R', 'hFE 369 (2 mA)'],
            ['2DC4672', '2DC4672', 'hFE 213 (100 mA)'],
            ['2DD1664R', 'DD1664R', 'hFE 233 (100 mA)'],
            ['2DD1766Q', 'DI_2DD1766Q', 'hFE 191 (100 mA)'],
            ['2DD2652', '2DD2652', 'hFE 507 (100 mA)'],
            ['2DD2656', '2DD2656', 'hFE 477 (100 mA)'],
            ['2DD2661', '2DD2661', 'hFE 469 (100 mA)'],
            ['2DD2678', '2DD2678', 'hFE 469 (100 mA)'],
            ['2DD2679', '2DD2679', 'hFE 451 (100 mA)'],
        ],
        PNP: [
            ['BC857A', 'DI_BC857A', 'hFE 231 (2 mA)'],
            ['BC857AT', 'DI_BC857AT', 'hFE 231 (2 mA)'],
            ['BC857AW', 'DI_BC857AW', 'hFE 231 (2 mA)'],
            ['BC857B', 'DI_BC857B', 'hFE 306 (2 mA)'],
            ['BC857BFA', 'BC857BFA', 'hFE 242 (2 mA)'],
            ['2DA1201Y', 'DA1201Y', 'hFE 175 (100 mA)'],
            ['2DA1774R', 'DI_2DA1774R', 'hFE 367 (2 mA)'],
            ['2DA1797', '2DA1797', 'hFE 165 (100 mA)'],
            ['2DA1971', '2DA1971', 'hFE 133 (100 mA)'],
            ['2DB1132R', 'DI_2DB1132R', 'hFE 268 (100 mA)'],
            ['2DB1182Q', '2DB1182Q', 'hFE 186 (100 mA)'],
            ['2DB1184Q', '2DB1184Q', 'hFE 186 (100 mA)'],
            ['2DB1694', '2DB1694', 'hFE 470 (100 mA)'],
            ['2DB1713', '2DB1713', 'hFE 810 (100 mA)'],
            ['2DB1714', '2DB1714', 'hFE 416 (100 mA)'],
        ],
        NMOS: [
            ['2N7002', '2N7002', 'VTO 2.5 V, RDS(on) 2.1 \u03a9'],
            ['2N7002A', 'DI_2N7002A', 'VTO 2 V, RDS(on) 3.7 \u03a9'],
            ['2N7002DW', 'DI_2N7002DW', 'VTO 1.5 V, RDS(on) 4.6 \u03a9'],
            ['2N7002E', 'DI_2N7002E', 'VTO 2.5 V, RDS(on) 200 \u03a9'],
            ['2N7002K', 'DI_2N7002K', 'VTO 2.5 V, RDS(on) 4.7 \u03a9'],
            ['2N7002T', 'DI_2N7002T', 'VTO 1.5 V, RDS(on) 4.2 \u03a9'],
            ['2N7002W', 'DI_2N7002W', 'VTO 1.5 V, RDS(on) 4.6 \u03a9'],
        ],
    };

    // JFETs: [names, what they are like at VDS = 15 V, model values]. That library has one model for each process, so transistors
    // of one process are equal here.
    const JFETS = {
        NJF: [
            ['2N5457 2N5458 2N5459', 'IDSS 11.9 mA, VGS(off) \u22122.7 V',
                'VTO=-2.713168 BETA=28.519268m LAMBDA=10m IS=10f RS=177.127857 CGD=4.191359p CGS=5.347658p PB=967.073084m ' +
                    'KF=0.01401f AF=500.127534m'],
            ['J201 J202', 'IDSS 4.3 mA, VGS(off) \u22122.3 V',
                'VTO=-2.342435 BETA=2.953635m LAMBDA=9.999999m IS=10f RS=286.385332 CGD=2.783703p CGS=3.164213p ' +
                    'PB=1.937899 KF=4.997636E-019 AF=500.524773m'],
            ['MPF102 2N3819 BF244A BF244B BF244C BF245A BF245B BF245C 2N5486', 'IDSS 12 mA, VGS(off) \u22123.1 V',
                'VTO=-3.061588 BETA=286.155879m LAMBDA=20m IS=10f RS=239.291052 CGD=1.542479p CGS=2.567003p PB=1.49 ' +
                    'KF=7.905907f AF=499.953m'],
            ['2N5484 2N5485', 'IDSS 5.5 mA, VGS(off) \u22121.8 V',
                'VTO=-1.760992 BETA=6.596618m LAMBDA=20m IS=10f RS=173.517062 CGD=1.542479p CGS=2.567003p PB=1.49 ' +
                    'KF=8.819013E-018 AF=499.150595m'],
            ['J111 J112 J113', 'IDSS 39 mA, VGS(off) \u22122.8 V',
                'VTO=-2.81041 BETA=4.644731m LAMBDA=10m IS=10f RS=2.483091 CGD=5.321821p CGS=9.310367p PB=2.449314 ' +
                    'KF=1.462538E-018 AF=499.910353m'],
            ['J309 J310', 'IDSS 39 mA, VGS(off) \u22123.9 V',
                'VTO=-3.942262 BETA=1.747581m LAMBDA=29.999998m IS=10f RS=17.536109m CGD=7.530502p CGS=7.795544p ' +
                    'PB=777.7421m KF=1.413534E-018 AF=500.014338m'],
        ],
        PJF: [
            ['2N3820 2N5460 2N5461 2N5462', 'IDSS 5.9 mA, VGS(off) 3.2 V',
                'VTO=-3.180721 BETA=149.406917m LAMBDA=37.5m IS=10f RS=509.288793 CGD=3.633806p CGS=8.193691p PB=4.447909 ' +
                    'KF=231.313289f AF=500.449309m'],
            ['J174 J175 J176 J177', 'IDSS 19 mA, VGS(off) 5 V',
                'VTO=-5.038864 BETA=305.170017u LAMBDA=100m IS=10f RS=278.933741m CGD=24.919028p CGS=11.580672p ' +
                    'PB=636.46948m KF=2.799219E-018 AF=499.862781m'],
        ],
    };

    // The nodes of a subcircuit that has the pins of the part in another order.
    const ORDER = {'3.0SMCJ22A': [1, 0]};

    // The model value that is the value of the part on the board: current gain or Zener voltage.
    const MAIN = {NPN: 'BF', PNP: 'BF', ZENER: 'BV'};

    const lists = {};
    Object.keys(PARTS).forEach((type) => {
        lists[type] = PARTS[type].map(([name, model, about, group]) => {
            const {pairs, lines} = written[model];
            const part = {name, about, group: group || 'Transistors', model: lines ? model : name.replace(/\W/g, '_'), value: '',
                text: pairs || '', lines, order: ORDER[name]};
            if (MAIN[type]) {
                part.text = pairs.replace(new RegExp(`(^| )${MAIN[type]}=(\\S+) ?`), (all, before, value) => {
                    part.value = value;
                    return before;
                }).trim();
            }
            return part;
        });
    });
    Object.keys(JFETS).forEach((type) => {
        lists[type] = [].concat(...JFETS[type].map(([names, about, text]) => names.split(' ').map((name) =>
            ({name, about, group: 'Transistors', model: name, value: '', text})))).sort((a, b) => (a.name < b.name ? -1 : 1));
    });

    /**
     * The real parts of a type, in the order of the menu.
     *
     * @param {String} type D, LED, ZENER, NPN, PNP, NMOS, NJF or PJF
     * @returns {Array} [{name, about, group, model, value, text, lines, order}]: value and text are the two halves of the part's
     *     value; a subcircuit has lines instead, and order when its nodes are not in the order of the pins
     */
    const list = (type) => (Object.prototype.hasOwnProperty.call(lists, type) ? lists[type] : []);

    /**
     * The real part that a value names.
     *
     * @param {String} type
     * @param {String} value
     * @returns {Object|null} One of list(), or null
     */
    const find = (type, value) => list(type).find((p) => p.name === String(value).trim().toUpperCase()) || null;

    return {list, find};
});

})(defineAs("filter_ngspice/models"));
(function(define) {
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Writes numbers with SI prefixes, in the way of the person's language.
 *
 * @module     filter_ngspice/numbers
 * @copyright  2026 Adriano Ruseler
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define([], function() {
    const PREFIXES = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, '\u00b5'], [1e-9, 'n'], [1e-12, 'p'],
        [1e-15, 'f']];

    // The decimal separator of the person's language: 1.5 or 1,5.
    let decimal = '.';

    // The SI prefix that suits a value: 0.002 gives [1e-3, 'm'].
    const prefix = (v) => {
        const size = Math.abs(v) * (1 + 1e-9);
        return PREFIXES.find((p) => size >= p[0]) || [1, ''];
    };

    const round = (v, digits) => Number(v.toPrecision(digits || 4)).toString().replace('.', decimal);

    const withUnit = (v, unit, digits) => {
        const p = prefix(v);
        return `${round(v / p[0], digits)} ${p[1]}${unit}`.trim();
    };

    // The same, but dB, degrees and numbers without a unit get no prefix.
    const full = (v, unit, digits) => (unit === 'dB' || unit === '\u00b0' || !unit ? `${round(v, digits)} ${unit}`.trim() :
        withUnit(v, unit, digits));

    return {
        prefix,
        round,
        withUnit,
        full,
        setDecimal: (separator) => {
            decimal = separator || '.';
        },
    };
});

})(defineAs("filter_ngspice/numbers"));
(function(define) {
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Models of real op-amps from their manufacturers, for the op-amp of the board, of the 555 timer and of PWM controllers.
 *
 * The texts in this file are not part of the plugin's own code: each belongs to the manufacturer that its first lines name, and
 * these lines have the terms. LM324, LM358, TL072 and TL082 are unchanged. OPA171 is translated from PSpice; its text says how.
 * The 555 comes from a web forum, which its text names, after a circuit in a Fairchild data book. TL494 and SG3525A are written for
 * ngspice after models of unknown origin.
 *
 * @module     filter_ngspice/opamps
 * @copyright  2026 Adriano Ruseler
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define([], function() {
    // The pins of a real op-amp on the board, in this order.
    const PINS = ['p', 'n', 'o', 'vp', 'vn'];

    // About: gain-bandwidth product and slew rate of the model. Order: the pins in the order of the subcircuit.
    const OPAMPS = {
        LM324: {subcircuit: 'LM324', about: '1 MHz, 0.6 V/\u00b5s', order: 'n p o vp vn', text: `
* WARNING : please consider following remarks before usage
*
* 1) All models are a tradeoff between accuracy and complexity (ie. simulation
*    time).
* 2) Macromodels are not a substitute to breadboarding, they rather confirm the
*    validity of a design approach and help to select surrounding component values.
*
* 3) A macromodel emulates the NOMINAL performance of a TYPICAL device within
*    SPECIFIED OPERATING CONDITIONS (ie. temperature, supply voltage, etc.).
*    Thus the macromodel is often not as exhaustive as the datasheet, its goal
*    is to illustrate the main parameters of the product.
*
* 4) Data issued from macromodels used outside of its specified conditions
*    (Vcc, Temperature, etc) or even worse: outside of the device operating
*    conditions (Vcc, Vicm, etc) are not reliable in any way.
*
*
** Standard Linear Ics Macromodels, 1993.
** CONNECTIONS :
* 1 INVERTING INPUT
* 2 NON-INVERTING INPUT
* 3 OUTPUT
* 4 POSITIVE POWER SUPPLY
* 5 NEGATIVE POWER SUPPLY
.SUBCKT LM324 1 2 3 4 5
***************************
.MODEL MDTH D IS=1E-8 KF=3.104131E-15 CJO=10F
* INPUT STAGE
CIP 2 5 1.000000E-12
CIN 1 5 1.000000E-12
EIP 10 5 2 5 1
EIN 16 5 1 5 1
RIP 10 11 2.600000E+01
RIN 15 16 2.600000E+01
RIS 11 15 2.003862E+02
DIP 11 12 MDTH 400E-12
DIN 15 14 MDTH 400E-12
VOFP 12 13 DC 0
VOFN 13 14 DC 0
IPOL 13 5 1.000000E-05
CPS 11 15 3.783376E-09
DINN 17 13 MDTH 400E-12
VIN 17 5 0.000000e+00
DINR 15 18 MDTH 400E-12
VIP 4 18 2.000000E+00
FCP 4 5 VOFP 3.400000E+01
FCN 5 4 VOFN 3.400000E+01
FIBP 2 5 VOFN 2.000000E-03
FIBN 5 1 VOFP 2.000000E-03
* AMPLIFYING STAGE
FIP 5 19 VOFP 3.600000E+02
FIN 5 19 VOFN 3.600000E+02
RG1 19 5 3.652997E+06
RG2 19 4 3.652997E+06
CC 19 5 6.000000E-09
DOPM 19 22 MDTH 400E-12
DONM 21 19 MDTH 400E-12
HOPM 22 28 VOUT 7.500000E+03
VIPM 28 4 1.500000E+02
HONM 21 27 VOUT 7.500000E+03
VINM 5 27 1.500000E+02
EOUT 26 23 19 5 1
VOUT 23 5 0
ROUT 26 3 20
COUT 3 5 1.000000E-12
DOP 19 25 MDTH 400E-12
VOP 4 25 2.242230E+00
DON 24 19 MDTH 400E-12
VON 24 5 7.922301E-01
.ENDS
`},
        LM358: {subcircuit: 'LM358/NS', about: '0.6 MHz, 0.5 V/\u00b5s', order: 'p n vp vn o', text: `
*//////////////////////////////////////////////////////////////////////
* (C) National Semiconductor, Inc.
* Models developed and under copyright by:
* National Semiconductor, Inc.

*/////////////////////////////////////////////////////////////////////
* Legal Notice: This material is intended for free software support.
* The file may be copied, and distributed; however, reselling the
*  material is illegal

*////////////////////////////////////////////////////////////////////
* For ordering or technical information on these models, contact:
* National Semiconductor's Customer Response Center
*                 7:00 A.M.--7:00 P.M.  U.S. Central Time
*                                (800) 272-9959
* For Applications support, contact the Internet address:
*  amps-apps@galaxy.nsc.com

*//////////////////////////////////////////////////////////
*LM358 DUAL OPERATIONAL AMPLIFIER MACRO-MODEL
*//////////////////////////////////////////////////////////
*
* connections:      non-inverting input
*                   |   inverting input
*                   |   |   positive power supply
*                   |   |   |   negative power supply
*                   |   |   |   |   output
*                   |   |   |   |   |
*                   |   |   |   |   |
.SUBCKT LM358/NS    1   2  99  50  28
*
*Features:
*Eliminates need for dual supplies
*Large DC voltage gain =             100dB
*High bandwidth =                     1MHz
*Low input offset voltage =            2mV
*Wide supply range =       +-1.5V to +-16V
*
*NOTE: Model is for single device only and simulated
*      supply current is 1/2 of total device current.
*      Output crossover distortion with dual supplies
*      is not modeled.
*
****************INPUT STAGE**************
*
IOS 2 1 5N
*^Input offset current
R1 1 3 500K
R2 3 2 500K
I1 99 4 100U
R3 5 50 517
R4 6 50 517
Q1 5 2 4 QX
Q2 6 7 4 QX
*Fp2=1.2 MHz
C4 5 6 128.27P
*
***********COMMON MODE EFFECT***********
*
I2 99 50 75U
*^Quiescent supply current
EOS 7 1 POLY(1) 16 49 2E-3 1
*Input offset voltage.^
R8 99 49 60K
R9 49 50 60K
*
*********OUTPUT VOLTAGE LIMITING********
V2 99 8 1.63
D1 9 8 DX
D2 10 9 DX
V3 10 50 .635
*
**************SECOND STAGE**************
*
EH 99 98 99 49 1
G1 98 9 POLY(1) 5 6 0 9.8772E-4 0 .3459
*Fp1=7.86 Hz
R5 98 9 101.2433MEG
C3 98 9 200P
*
***************POLE STAGE***************
*
*Fp=2 MHz
G3 98 15 9 49 1E-6
R12 98 15 1MEG
C5 98 15 7.9577E-14
*
*********COMMON-MODE ZERO STAGE*********
*
*Fpcm=10 KHz
G4 98 16 3 49 5.6234E-8
L2 98 17 15.9M
R13 17 16 1K
*
**************OUTPUT STAGE**************
*
F6 50 99 POLY(1) V6 300U 1
E1 99 23 99 15 1
R16 24 23 17.5
D5 26 24 DX
V6 26 22 .63V
R17 23 25 17.5
D6 25 27 DX
V7 22 27 .63V
V5 22 21 0.27V
D4 21 15 DX
V4 20 22 0.27V
D3 15 20 DX
L3 22 28 500P
RL3 22 28 100K
*
***************MODELS USED**************
*
.MODEL DX D(IS=1E-15)
.MODEL QX PNP(BF=1.111E3)
*
.ENDS
*$
`},
        TL072: {subcircuit: 'TL072', about: '3 MHz, 13 V/\u00b5s', order: 'p n vp vn o', text: `
* TL072 OPERATIONAL AMPLIFIER "MACROMODEL" SUBCIRCUIT
* CREATED USING PARTS RELEASE 4.01 ON 06/16/89 AT 13:08
* (REV N/A)      SUPPLY VOLTAGE: +/-15V
* CONNECTIONS:   NON-INVERTING INPUT
*                | INVERTING INPUT
*                | | POSITIVE POWER SUPPLY
*                | | | NEGATIVE POWER SUPPLY
*                | | | | OUTPUT
*                | | | | |
.SUBCKT TL072    1 2 3 4 5
*
  C1   11 12 3.498E-12
  C2    6  7 15.00E-12
  DC    5 53 DX
  DE   54  5 DX
  DLP  90 91 DX
  DLN  92 90 DX
  DP    4  3 DX
  EGND 99  0 POLY(2) (3,0) (4,0) 0 .5 .5
  FB    7 99 POLY(5) VB VC VE VLP VLN 0 4.715E6 -5E6 5E6 5E6 -5E6
  GA    6  0 11 12 282.8E-6
  GCM   0  6 10 99 8.942E-9
  ISS   3 10 DC 195.0E-6
  HLIM 90  0 VLIM 1K
  J1   11  2 10 JX
  J2   12  1 10 JX
  R2    6  9 100.0E3
  RD1   4 11 3.536E3
  RD2   4 12 3.536E3
  RO1   8  5 150
  RO2   7 99 150
  RP    3  4 2.143E3
  RSS  10 99 1.026E6
  VB    9  0 DC 0
  VC    3 53 DC 2.200
  VE   54  4 DC 2.200
  VLIM  7  8 DC 0
  VLP  91  0 DC 25
  VLN   0 92 DC 25
.MODEL DX D(IS=800.0E-18)
.MODEL JX PJF(IS=15.00E-12 BETA=270.1E-6 VTO=-1)
.ENDS
`},
        TL082: {subcircuit: 'TL082', about: '3 MHz, 13 V/\u00b5s', order: 'p n vp vn o', text: `
* TL082 operational amplifier "macromodel" subcircuit
* created using Parts release 4.01 on 08/08/91 at 13:08
* (REV N/A)
* connections:   non-inverting input
*                | inverting input
*                | | positive power supply
*                | | | negative power supply
*                | | | | output
*                | | | | |
.subckt TL082  1 2 3 4 5
*
  c1   11 12 3.498E-12
  c2    6  7 15.00E-12
  dc    5 53 dx
  de   54  5 dx
  dlp  90 91 dx
  dln  92 90 dx
  dp    4  3 dx
  egnd 99  0 poly(2) (3,0) (4,0) 0 .5 .5
  fb    7 99 poly(5) vb vc ve vlp vln 0 4.715E6 -5E6 5E6 5E6 -5E6
  ga    6  0 11 12 282.8E-6
  gcm   0  6 10 99 8.942E-9
  iss   3 10 dc 195.0E-6
  hlim 90  0 vlim 1K
  j1   11  2 10 jx
  j2   12  1 10 jx
  r2    6  9 100.0E3
  rd1   4 11 3.536E3
  rd2   4 12 3.536E3
  ro1   8  5 150
  ro2   7 99 150
  rp    3  4 2.143E3
  rss  10 99 1.026E6
  vb    9  0 dc 0
  vc    3 53 dc 2.200
  ve   54  4 dc 2.200
  vlim  7  8 dc 0
  vlp  91  0 dc 25
  vln   0 92 dc 25
.model dx D(Is=800.0E-18)
.model jx PJF(Is=15.00E-12 Beta=270.1E-6 Vto=-1)
.ends


`},
        OPA171: {subcircuit: 'OPA171', about: '3 MHz, 1.5 V/\u00b5s', order: 'p n vp vn o', text: `
* OPA171 - Rev. B
* Created by Ian Williams; January 17, 2017
* Created with Green-Williams-Lis Op Amp Macro-model Architecture
* Copyright 2017 by Texas Instruments Corporation
* CHANGED for ngspice in filter_ngspice, 2026: VSWITCH is pswitch, IF/LIMIT/PWR are written for ngspice, the noiseless
* resistors have noisy=0, and OR_SW (overload recovery) has Von=100m Ron=0.1 instead of Von=1m Ron=10m.
******************************************************
* MACRO-MODEL SIMULATED PARAMETERS:
******************************************************
* OPEN-LOOP GAIN AND PHASE VS. FREQUENCY  WITH RL, CL EFFECTS (Aol)
* UNITY GAIN BANDWIDTH (GBW)
* INPUT COMMON-MODE REJECTION RATIO VS. FREQUENCY (CMRR)
* POWER SUPPLY REJECTION RATIO VS. FREQUENCY (PSRR)
* DIFFERENTIAL INPUT IMPEDANCE (Zid)
* COMMON-MODE INPUT IMPEDANCE (Zic)
* OPEN-LOOP OUTPUT IMPEDANCE VS. FREQUENCY (Zo)
* OUTPUT CURRENT THROUGH THE SUPPLY (Iout)
* INPUT VOLTAGE NOISE DENSITY VS. FREQUENCY (en)
* INPUT CURRENT NOISE DENSITY VS. FREQUENCY (in)
* OUTPUT VOLTAGE SWING vs. OUTPUT CURRENT (Vo)
* SHORT-CIRCUIT OUTPUT CURRENT (Isc)
* QUIESCENT CURRENT (Iq)
* SETTLING TIME VS. CAPACITIVE LOAD (ts)
* SLEW RATE (SR)
* SMALL SIGNAL OVERSHOOT VS. CAPACITIVE LOAD
* LARGE SIGNAL RESPONSE
* OVERLOAD RECOVERY TIME (tor)
* INPUT BIAS CURRENT (Ib)
* INPUT OFFSET CURRENT (Ios)
* INPUT OFFSET VOLTAGE (Vos)
* INPUT COMMON-MODE VOLTAGE RANGE (Vcm)
* INPUT/OUTPUT ESD CELLS (ESDin, ESDout)
******************************************************
.subckt OPA171 IN+ IN- VCC VEE OUT
******************************************************
* MODEL DEFINITIONS:
.model BB_SW pswitch(cntl_on=700e-3 cntl_off=0 r_on=50 r_off=1e9 log=TRUE)
.model ESD_SW pswitch(cntl_on=500e-3 cntl_off=100e-3 r_on=50 r_off=1e9 log=TRUE)
.model OL_SW pswitch(cntl_on=900e-3 cntl_off=800e-3 r_on=1e-3 r_off=1e9 log=TRUE)
.model OR_SW pswitch(cntl_on=100m cntl_off=0 r_on=0.1 r_off=1e9 log=TRUE)
******************************************************
V_OS N041 en_n 214.023e-6
R1 N043 N042 1e-3 noisy=0
R2 N049 ESDn 1e-3 noisy=0
R3 N063 0 1e12 noisy=0
C1 N063 0 1
R4 VCC_B N062 1e-3 noisy=0
C2 N062 0 1e-15
C3 N064 0 1e-15
R5 N064 VEE_B 1e-3 noisy=0
G_PSR N043 N044 N005 N014 1e-3
R6 MID N047 1e9 noisy=0
VCM_MIN N048 VEE_B -0.1
R7 N048 MID 1e9 noisy=0
VCM_MAX N047 VCC_B -2
XVCM_CLAMP N044 MID N045 MID N047 N048 VCCS_EXT_LIM
R8 N045 MID 1 noisy=0
C4 VCM_CLAMP MID 1e-15
R9 N045 VCM_CLAMP 1e-3 noisy=0
V4 N061 OUT 0
R10 MID N051 1e9 noisy=0
R11 MID N052 1e9 noisy=0
XIQp VIMON MID VCC MID VCCS_LIM_IQ
XIQn MID VIMON VEE MID VCCS_LIM_IQ
R12 VCC_B N016 1e3 noisy=0
R13 N029 VEE_B 1e3 noisy=0
XCLAWp VIMON MID N016 VCC_B VCCS_LIM_CLAWp
XCLAWn MID VIMON VEE_B N029 VCCS_LIM_CLAWn
R14 VEE_CLP MID 1e3 noisy=0
R15 MID VCC_CLP 1e3 noisy=0
R16 N017 N016 1e-3 noisy=0
R17 N030 N029 1e-3 noisy=0
C5 MID N017 1e-15
C6 N030 MID 1e-15
R18 VOUT_S N052 100 noisy=0
C7 VOUT_S MID 1e-9
G2 MID VCC_CLP N017 MID 1e-3
G3 MID VEE_CLP N030 MID 1e-3
XCL_AMP N013 N039 VIMON MID N020 N027 CLAMP_AMP_LO
V_ISCp N013 MID 25
V_ISCn N039 MID -35
XOL_SENSE MID N068 OLN OLP OL_SENSE
R19 N039 MID 1e9 noisy=0
R20 N027 MID 1 noisy=0
C8 N028 MID 1e-15
R21 MID N020 1 noisy=0
R22 MID N013 1e9 noisy=0
C9 MID N021 1e-15
XCLAW_AMP VCC_CLP VEE_CLP VOUT_S MID N018 N025 CLAMP_AMP_LO
R23 VEE_CLP MID 1e9 noisy=0
R24 N025 MID 1 noisy=0
C10 N026 MID 1e-15
R25 MID N018 1 noisy=0
R26 MID VCC_CLP 1e9 noisy=0
C11 MID N019 1e-15
XCL_SRC N021 N028 CL_CLAMP MID VCCS_LIM_4
XCLAW_SRC N019 N026 CLAW_CLAMP MID VCCS_LIM_3
R27 N018 N019 1e-3 noisy=0
R28 N026 N025 1e-3 noisy=0
R29 N020 N021 1e-3 noisy=0
R30 N028 N027 1e-3 noisy=0
R31 N068 MID 1 noisy=0
R32 N068 SW_OL 100 noisy=0
C12 SW_OL MID 10e-12
R33 VIMON N051 100 noisy=0
C13 VIMON MID 1e-9
C_DIFF en_p ESDn 3e-12
C_CMn ESDn MID 3e-12
C_CMp MID en_p 3e-12
I_Q VCC VEE 475e-6
I_B N044 MID 8e-12
I_OS N049 MID 4e-12
R36 N037 MID 1 noisy=0
R37 N040 MID 1e9 noisy=0
R38 MID N023 1 noisy=0
R39 MID N015 1e9 noisy=0
XGR_AMP N015 N040 N022 MID N023 N037 CLAMP_AMP_HI
XGR_SRC N024 N038 CLAMP MID VCCS_LIM_GR
C17 MID N024 1e-15
C18 N038 MID 1e-15
V_GRn N040 MID -50
V_GRp N015 MID 50
R40 N023 N024 1e-3 noisy=0
R41 N038 N037 1e-3 noisy=0
R42 VSENSE N022 1e-3 noisy=0
C19 MID N022 1e-15
R43 MID VSENSE 1e3 noisy=0
G_CMR N041 N042 N012 MID 1e-3
G8 MID CLAW_CLAMP N050 MID 1e-3
R45 MID CLAW_CLAMP 1e3 noisy=0
G9 MID CL_CLAMP CLAW_CLAMP MID 1e-3
R46 MID CL_CLAMP 1e3 noisy=0
R47 N059 VCLP 100 noisy=0
C24 MID VCLP 100e-12
E4 N059 MID CL_CLAMP MID 1
E5 N052 MID OUT MID 1
H1 N051 MID V4 1e3
AS1 %gd(SW_OL MID) %gd(N054 N053) OL_SW
R52 MID en_p 1e9 noisy=0
R53 ESDn MID 1e9 noisy=0
R_CMR N042 N041 1e3 noisy=0
R59 N062 N063 1e6 noisy=0
R60 N063 N064 1e6 noisy=0
R_PSR N044 N043 1e3 noisy=0
G15 MID VSENSE CLAMP MID 1e-3
V_ORp N036 VCLP 3
V_ORn N031 VCLP -3
V11 N033 N032 0
V12 N034 N035 0
H2 OLN MID V11 -1
H3 OLP MID V12 1
AS2 %gd(ESDn VCC) %gd(VCC ESDn) ESD_SW
AS3 %gd(en_p VCC) %gd(VCC en_p) ESD_SW
AS4 %gd(VEE ESDn) %gd(ESDn VEE) ESD_SW
AS5 %gd(VEE en_p) %gd(en_p VEE) ESD_SW
AS6 %gd(OUT VCC) %gd(VCC OUT) ESD_SW
AS7 %gd(VEE OUT) %gd(OUT VEE) ESD_SW
E1 MID 0 N063 0 1
G16 0 VCC_B VCC 0 1
G17 0 VEE_B VEE 0 1
R88 VCC_B 0 1 noisy=0
R89 VEE_B 0 1 noisy=0
AS8 %gd(CLAMP N034) %gd(N034 CLAMP) OR_SW
AS9 %gd(N033 CLAMP) %gd(CLAMP N033) OR_SW
Xi_np en_n MID FEMT
Xi_nn ESDn MID FEMT
XVCCS_LIM_1 VCM_CLAMP N049 MID N046 VCCS_LIM_1
XVCCS_LIM_2 N046 MID MID CLAMP VCCS_LIM_2
R44 N046 MID 1e6 noisy=0
R58 CLAMP MID 1e6 noisy=0
C20 CLAMP MID 1.484e-7
AS10 %gd(ESDn en_p) %gd(en_p ESDn) BB_SW
AS11 %gd(en_p ESDn) %gd(ESDn en_p) BB_SW
R34 en_p IN+ 10e-3 noisy=0
R35 ESDn IN- 10e-3 noisy=0
R48 MID N050 1e6 noisy=0
G1 MID N050 VSENSE MID 1e-6
C14 N050 MID 7.4e-15
Rx N061 N060 1.65e4 noisy=0
Rdummy N061 MID 1.65e3 noisy=0
G_Zo MID N053 CL_CLAMP N061 172
Rdc1 N053 MID 1 noisy=0
R49 N053 N054 1e5 noisy=0
R50 N054 MID 1.266e3 noisy=0
G4 MID N057 N054 MID 80
C15 N054 N053 1.592e-6
R51 N057 MID 1 noisy=0
C16 N067 MID 1.929e-10
R54 N067 N058 10e3 noisy=0
R55 N058 N057 1.547e6 noisy=0
C23 N007 N006 1.516e-12
G_adjust1 MID N006 en_p MID 4.75e-4
Rsrc1 N006 MID 1 noisy=0
R56 N007 MID 2.104e5 noisy=0
R57 N007 N006 1e8 noisy=0
G5 MID N008 N007 MID 1
Rsrc2 N008 MID 1 noisy=0
R61 N009 N008 1e4 noisy=0
C25 N009 N008 1.516e-8
R62 N009 MID 2.104e1 noisy=0
G6 MID N012 N009 MID 4.762e2
Rsrc3 N012 MID 1 noisy=0
C26 N011 N010 3.745e-10
G_adjust2 MID N010 VEE_B MID 1.588e-1
Rsrc4 N010 MID 1 noisy=0
R63 N011 MID 6.296e2 noisy=0
R64 N011 N010 1e8 noisy=0
G7 MID N014 N011 MID 1
Rsrc5 N014 MID 1 noisy=0
C27 N003 N004 2.792e-12
G_adjust3 MID N004 VCC_B MID 3.772e-4
Rsrc6 N004 MID 1 noisy=0
R65 N003 MID 2.658e5 noisy=0
R66 N003 N004 1e8 noisy=0
G10 MID N002 N003 MID 1
Rsrc7 N002 MID 1 noisy=0
R67 N001 N002 1e4 noisy=0
C28 N001 N002 2.792e-8
R68 N001 MID 2.658e1 noisy=0
G11 MID N005 N001 MID 3.772e2
Rsrc8 N005 MID 1 noisy=0
Xe_n N065 MID VNSE
G12 MID N066 N065 N069 1
R69 N066 N069 1e6 noisy=0
R70 N066 N069 11.786e3 noisy=0
C29 N066 N069 6.75e-12
R71 N069 N070 15e3 noisy=0
C30 N070 MID 106e-12
Rpd N070 MID 1e9 noisy=0
E2 en_p en_n N066 MID 1
G13 MID N055 N058 MID 1
R72 N055 MID 1 noisy=0
R73 N056 N055 1e4 noisy=0
R74 MID N056 5 noisy=0
C21 N056 N055 3.183e-13
XVCCS_LIM_ZO N056 MID MID N060 VCCS_LIM_ZO
R76 MID N060 1 noisy=0
G14 MID N032 N031 MID 1
G18 MID N035 N036 MID 1
R77 MID N032 1 noisy=0
R78 MID N035 1 noisy=0
.ends OPA171
*
.subckt CLAMP_AMP_HI VC+ VC- VIN COM VO+ VO-
.param G=10
GVo+ COM Vo+ Value = {V(VIN,COM)>V(VC+,COM) ? ((V(VIN,COM)-V(VC+,COM))*G) : 0}
GVo- COM Vo- Value = {V(VIN,COM)<V(VC-,COM) ? ((V(VC-,COM)-V(VIN,COM))*G) : 0}
.ends CLAMP_AMP_HI
*
.subckt OL_SENSE 1   2  3  4
GSW+ 1 2 Value = {(V(3,1)>10m || V(4,1)>10m) ? 1 : 0}
.ends OL_SENSE
*
.subckt FEMT 1 2
.param FLWF=1e-3
.param NLFF=1
.param NVRF=1
.param GLFF={pwr(FLWF,0.25)*NLFF/1164}
.param RNVF={1.184*pwr(NVRF,2)}
.model DVNF D KF={pwr(FLWF,0.5)/1e11} IS=1.0e-16
I1 0 7 10e-3
I2 0 8 10e-3
D1 7 0 DVNF
D2 8 0 DVNF
E1 3 6 7 8 {GLFF}
R1 3 0 1e9
R2 3 0 1e9
R3 3 6 1e9
E2 6 4 5 0 10
R4 5 0 {RNVF}
R5 5 0 {RNVF}
R6 3 4 1e9
R7 4 0 1e9
G1 1 2 3 4 1e-6
.ends FEMT
*
.subckt VCCS_EXT_LIM VIN+ VIN- IOUT- IOUT+ VP+ VP-
.param Gain = 1
G1 IOUT+ IOUT- VALUE={min(max(Gain*V(VIN+,VIN-),V(VP-,VIN-)),V(VP+,VIN-))}
.ends VCCS_EXT_LIM
*
.subckt VCCS_LIM_1 VC+ VC- IOUT+ IOUT-
.param Gain = 1e-4
.param Ipos = .5
.param Ineg = -.5
G1 IOUT+ IOUT- VALUE={min(max(Gain*V(VC+,VC-),Ineg),Ipos)}
.ends VCCS_LIM_1
*
.subckt VCCS_LIM_2 VC+ VC- IOUT+ IOUT-
.param Gain = 3.40e-2
.param Ipos = 0.224
.param Ineg = -0.224
G1 IOUT+ IOUT- VALUE={min(max(Gain*V(VC+,VC-),Ineg),Ipos)}
.ends VCCS_LIM_2
*
.subckt VCCS_LIM_3 VC+ VC- IOUT+ IOUT-
.param Gain = 1
.param Ipos = 100e-3
.param Ineg = -100e-3
G1 IOUT+ IOUT- VALUE={min(max(Gain*V(VC+,VC-),Ineg),Ipos)}
.ends VCCS_LIM_3
*
.subckt VCCS_LIM_4 VC+ VC- IOUT+ IOUT-
.param Gain = 1
.param Ipos = 200e-3
.param Ineg = -200e-3
G1 IOUT+ IOUT- VALUE={min(max(Gain*V(VC+,VC-),Ineg),Ipos)}
.ends VCCS_LIM_4
*
.subckt VCCS_LIM_CLAWn VC+ VC- IOUT+ IOUT-
G1 IOUT+ IOUT- TABLE {abs(V(VC+,VC-))} =
+(0, 1e-5)
+(3.38, 3.1e-5)
+(3.66, 3.2e-5)
+(3.87, 7.8e-5)
+(6.67, 5.64e-4)
+(8, 8.48e-4)
+(15, 2.23e-3)
+(35, 6.3e-3)
.ends VCCS_LIM_CLAWn
*
.subckt VCCS_LIM_IQ VC+ VC- IOUT+ IOUT-
.param Gain = 1e-3
G1 IOUT+ IOUT- VALUE={V(VC+,VC-)<=0 ? 0 : Gain*V(VC+,VC-)}
.ends VCCS_LIM_IQ
*
.subckt VNSE 1 2
.param FLW=20
.param NLF=45
.param NVR=14
.param GLF={pwr(FLW,0.25)*NLF/1164}
.param RNV={1.184*pwr(NVR,2)}
.model DVN D KF={pwr(FLW,0.5)/1E11} IS=1.0E-16
I1 0 7 10E-3
I2 0 8 10E-3
D1 7 0 DVN
D2 8 0 DVN
E1 3 6 7 8 {GLF}
R1 3 0 1E9
R2 3 0 1E9
R3 3 6 1E9
E2 6 4 5 0 10
R4 5 0 {RNV}
R5 5 0 {RNV}
R6 3 4 1E9
R7 4 0 1E9
E3 1 2 3 4 1
.ends VNSE
*
.subckt CLAMP_AMP_LO VC+ VC- VIN COM VO+ VO-
.param G=1
GVo+ COM Vo+ Value = {V(VIN,COM)>V(VC+,COM) ? ((V(VIN,COM)-V(VC+,COM))*G) : 0}
GVo- COM Vo- Value = {V(VIN,COM)<V(VC-,COM) ? ((V(VC-,COM)-V(VIN,COM))*G) : 0}
.ends CLAMP_AMP_LO
*
.subckt VCCS_LIM_GR VC+ VC- IOUT+ IOUT-
.param Gain = 1
.param Ipos = 0.5
.param Ineg = -0.5
G1 IOUT+ IOUT- VALUE={min(max(Gain*V(VC+,VC-),Ineg),Ipos)}
.ends VCCS_LIM_GR
*
.subckt VCCS_LIM_CLAWp VC+ VC- IOUT+ IOUT-
G1 IOUT+ IOUT- TABLE {abs(V(VC+,VC-))} =
+(0, 1e-5)
+(7.1, 6.8e-4)
+(14.64, 1.54e-3)
+(25, 2.7e-3)
.ends VCCS_LIM_CLAWp
*
.subckt VCCS_LIM_ZO VC+ VC- IOUT+ IOUT-
.param Gain = 2e3
.param Ipos = 1e3
.param Ineg = -1.5e3
G1 IOUT+ IOUT- VALUE={min(max(Gain*V(VC+,VC-),Ineg),Ipos)}
.ends VCCS_LIM_ZO
*
`},
    };

    /**
     * The real op-amp that a value names.
     *
     * @param {String} value TL072, for example
     * @returns {Object|null} {name, about, lines, call}: call writes the end of the X line, from the nodes in the order of PINS
     */
    const find = (value) => {
        const name = String(value).trim().toUpperCase();
        if (!Object.prototype.hasOwnProperty.call(OPAMPS, name)) {
            return null;
        }
        const {subcircuit, about, order, text} = OPAMPS[name];
        return {name, about, lines: text.trim().split('\n').filter((line) => line.trim()),
            call: (nodes) => `${order.split(' ').map((pin) => nodes[PINS.indexOf(pin)]).join(' ')} ${subcircuit}`};
    };

    // The 555 timer. Pins: the number on the chip, the name, the place on the board, whether it can stay open. They are in the
    // order of the subcircuit.
    const TIMER = {
        name: 'UA555',
        pins: [[2, 'TRIG', -4, 2], [3, 'OUT', 4, 0, true], [4, 'RESET', 1, -4], [5, 'CONT', 1, 4, true], [6, 'THRES', -4, 0],
            [7, 'DISCH', -4, -2, true], [8, 'VCC', -1, -4], [1, 'GND', -1, 4]]
            .map(([number, name, x, y, optional]) => ({number, name, x, y, optional: Boolean(optional), input: name !== 'OUT',
                kind: 'analog'})),
        text: `
* TIMER 555
* CHANGED in filter_ngspice, 2026: ground is the pin GND instead of node 0.
* https://www.electro-tech-online.com/threads/spice-and-555-timer.5806/
.SUBCKT UA555  32 30 19 23 33 1  21 GND
*           TR O  R  F  TH D  V
*
* Taken from the Fairchild data book (1982) page 9-3
*SYM=UA555
*DWG=C:/SPICE/555/UA555.DWG
Q4 25 2 3 QP
Q5 GND 6 3 QP
Q6 6 6 8 QP
R1 9 21 4.7K
R2 3 21 830
R3 8 21 4.7K
Q7 2 33 5 QN
Q8 2 5 17 QN
Q9 6 4 17 QN
Q10 6 23 4 QN
Q11 12 20 10 QP
R4 10 21 1K
Q12 22 11 12 QP
Q13 14 13 12 QP
Q14 GND 32 11 QP
Q15 14 18 13 QP
R5 14 GND 100K
R6 22 GND 100K
R7 17 GND 10K
Q16 1 15 GND QN
Q17 15 19 31 QP
R8 18 23 5K
R9 18 GND 5K
R10 21 23 5K
Q18 27 20 21 QP
Q19 20 20 21 QP
R11 20 31 5K
D1 31 24 DA
Q20 24 25 GND QN
Q21 25 22 GND QN
Q22 27 24 GND QN
R12 25 27 4.7K
R13 21 29 6.8K
Q23 21 29 28 QN
Q24 29 27 16 QN
Q25 30 26 GND QN
Q26 21 28 30 QN
D2 30 29 DA
R14 16 15 100
R15 16 26 220
R16 16 GND 4.7K
R17 28 30 3.9K
Q3 2 2 9 QP
.MODEL DA D (RS=40 IS=1.0E-14 CJO=1PF)
.MODEL QP PNP (BF=20 BR=0.02 RC=4 RB=25 IS=1.0E-14 VA=50 NE=2)
+ CJE=12.4P VJE=1.1 MJE=.5 CJC=4.02P VJC=.3 MJC=.3 TF=229P TR=159N)
.MODEL QN NPN (IS=5.07F NF=1 BF=100 VAF=161 IKF=30M ISE=3.9P NE=2
+ BR=4 NR=1 VAR=16 IKR=45M RE=1.03 RB=4.12 RC=.412 XTB=1.5
+ CJE=12.4P VJE=1.1 MJE=.5 CJC=4.02P VJC=.3 MJC=.3 TF=229P TR=959P)
.ENDS
`,
    };

    // PWM controllers. The order of the pins is that of the chip and of the subcircuit; those in open can stay open.
    const CONTROLLERS = {
        TL494: {
            pins: '1IN+,1IN\u2212,FB,DTC,CT,RT,GND,C1,E1,E2,C2,VCC,OC,VREF,2IN\u2212,2IN+',
            open: 'FB C1 E1 E2 C2 VREF',
            text: `
* TL494 for filter_ngspice, 2026. Written for ngspice after a model of unknown origin (subcircuit TL494_5, comments in
* Russian): the same amplifiers, levels, dead time and outputs. New: CT has a real sawtooth, made by the current of RT, and
* there is no pin 17. The numbers of the nodes are the order of the pins of the chip.
.SUBCKT TL494 IN1 NIN1 FB DTC CT RT GND C1 E1 E2 C2 VCC OCT VREF NIN2 IN2
* Error amplifiers: gain 1e5, 2 mV of offset, 0.5 V/us.
BA1 GND A1 I=min(max(V(IN1,NIN1)-2m,-50m),50m)
RA1 A1 GND 100k
CA1 A1 GND 100n
DA1L VL A1 DGEN
DA1H A1 VH DGEN
BA2 GND A2 I=min(max(V(IN2,NIN2)-2m,-50m),50m)
RA2 A2 GND 100k
CA2 A2 GND 100n
DA2L VL A2 DGEN
DA2H A2 VH DGEN
VLOW VL GND 1.42
VHIGH VH GND 4.5
BMAX AM GND V=max(V(A1,GND),V(A2,GND))
DMAX AM FB DGEN
IFB FB GND 0.6m
* Supply current and references.
BSUP VCC GND I=pwl(max(V(VCC,GND),1),1,0,7,7.5m,40,9m)
BRT RT GND V=pwl(min(max(V(VCC,GND),1),6),1,0,6,3)
BREF VREF GND V=pwl(min(max(V(VCC,GND),1),6),1,0,6,5)
* Oscillator: 1.1 times the current of RT charges CT to 3 V, so the frequency is 1.1/(RT CT). It starts at time 0, because an
* oscillator has no operating point.
BCT GND CT I=time>0 ? min(max(0,-1.1*I(BRT)),(5-V(CT,GND))/100) : 0
RCT CT GND 100meg
BRES CT GND I=V(RES)*V(CT,GND)/10
* Comparisons as digital signals. LEV is the level that the sawtooth has to pass before an output conducts.
BLEV LEV GND V=V(FB,GND)<V(DTC,GND)+0.82 ? V(DTC,GND)+0.12 : V(FB,GND)-0.7
BON AON 0 V=V(CT,GND)-V(LEV,GND)
BHI AHI 0 V=V(CT,GND)-3
BLO ALO 0 V=30m-V(CT,GND)
BUV AUV 0 V=V(VCC,GND)-7
BOC AOC 0 V=V(OCT,GND)-2
* These switches do nothing, but ngspice makes its steps small near the threshold of a switch.
IW W 0 0
RW W 0 1k
SW1 W 0 AON 0 SWT
SW2 W 0 AHI 0 SWT
SW3 W 0 ALO 0 SWT
.model SWT SW(RON=1k ROFF=2k VT=0 VH=0)
AIN [AON AHI ALO AUV AOC] [DON DHI DLO DUV DOC] ADC
APU DONE PUP
ANHI DLO DLN INV1
ANDS [DHI DLN] DS ANDG
ARES DS DLO DONE NULL NULL DRES NULL LATCH
* The flip-flop changes at the end of each pulse. With the output control at VREF it lets the outputs take turns.
ANR DRES DNR INV1
ANDP [DON DUV DNR] DP ANDG
ANP DP DNP INV1
AFF FN DNP NULL NULL FQ FN TOGGLE
AB1 [DOC FQ] B1 NANDG
AB2 [DOC FN] B2 NANDG
AG1 [DP B1] G1 ANDG
AG2 [DP B2] G2 ANDG
ADO [G1 G2 DRES] [S1C S2C RES] DAC
* Outputs: transistors with free collector and emitter.
S1 C1 X1 S1C 0 SWO
S2 C2 X2 S2C 0 SWO
D1 X1 E1 DGEN
D2 X2 E2 DGEN
CO1 C1 GND 20p
CO2 C2 GND 20p
CO3 E1 GND 20p
CO4 E2 GND 20p
RO1 S1C 0 10k
RO2 S2C 0 10k
RO3 RES 0 10k
.model SWO SW(RON=10 ROFF=10meg VT=0.5 VH=0)
.model DGEN D(BV=500 CJO=2.5P IS=8N M=100M N=2 RS=400M TT=1N VJ=700M)
.model ADC adc_bridge(in_low=0 in_high=0 rise_delay=1n fall_delay=1n)
.model ANDG d_and(rise_delay=1n fall_delay=1n)
.model NANDG d_nand(rise_delay=1n fall_delay=1n)
.model INV1 d_inverter(rise_delay=1n fall_delay=1n)
.model PUP d_pullup
.model LATCH d_srlatch(ic=0 sr_delay=1n enable_delay=1n rise_delay=1n fall_delay=1n)
.model TOGGLE d_dff(ic=0 clk_delay=10n rise_delay=10n fall_delay=10n)
.model DAC dac_bridge(out_low=0 out_high=1 out_undef=0 t_rise=20n t_fall=20n)
.ENDS TL494
`},
        SG3525A: {
            pins: 'INV,NI,SYNC,OSC,CT,RT,DISCH,SS,COMP,SHDN,OUTA,GND,VC,OUTB,VIN,VREF',
            open: 'SYNC OSC SS COMP SHDN OUTA OUTB VREF',
            text: `
* SG3525A for filter_ngspice, 2026. Translated from an LTspice model of unknown origin to ngspice: its logic gates are XSPICE
* parts, its switches and ideal diodes are B sources. New: the ground is the pin GND, and outputs have 50 pF.
.SUBCKT SG3525A INV NI SYN OSC CT RT DCH SS CMP SHD OUA GND VC OUB VIN VRF
* Reference: 5.1 V, 80 mA at most. Supply current.
IREF GND VRF 80m
RREF VRF GND 170
BREF VRF GND I=max(0,V(VRF,GND)-5.075)
BSUP VIN GND I=pwl(max(V(VIN,GND),0),0,0,3,3.8m,7,19m,8,20m,40,24.1m)
BZVC VC GND I=max(0,(V(VC,GND)-40)*10)
* Undervoltage lockout and shutdown.
BUV UV GND V=2.775-2.325*tanh((V(VIN,GND)-7.25)*20)
RUV UV SDN 60k
RSD SHD SDN 5k
BSD SDN GND I=max(0,(V(SDN,GND)-1.2)/10)
QSS SS SDN QE QN
RQE QE GND 5k
BSS GND SS I=min(50u,(5.1-V(SS,GND))/500)
RSS SS GND 100meg
* Error amplifier.
RIN1 INV GND 1meg
RIN2 NI GND 1meg
RIN3 INV INX 1k
CIN NI INX 40p
BEA GND EA I=min(max(V(NI,INX)/700,-100u),100u)
REA EA GND 4meg
CEA EA GND 100p
RCMP EA CMP 30
BCL EA GND I=max(0,V(EA,GND)-5.8)+min(0,V(EA,GND)-0.2)
* Oscillator: the current of RT charges CT from 0.9 V to 3.2 V, then DCH discharges it.
VRT RT GND 3.64
* It starts at time 0, because an oscillator has no operating point.
BCT GND CT I=time>0 ? min(max(0,-I(VRT)),(5.1-V(CT,GND))/100) : 0
RCT CT GND 100meg
RSYN SYN GND 2k
BDCH DCH GND I=min(max(V(CKA)-2.05,0),1)*min(max((V(DCH,GND)-0.3)/50,0),50m)
BOSC OSX GND V=max(0,V(CKA)-1.6)
ROSC OSC OSX 250
* The comparisons, as digital signals.
BHI AHI 0 V=V(CT,GND)-3.2
BLO ALO 0 V=0.9-V(CT,GND)
BSY ASY 0 V=V(SYN,GND)-2
BPW APW 0 V=V(CT,GND)-min(V(EA,GND),V(SS,GND))
BSH ASH 0 V=V(SDN,GND)-0.634
* These switches do nothing, but ngspice makes its steps small near the threshold of a switch.
IW W 0 0
RW W 0 1k
SW1 W 0 AHI 0 SWT
SW2 W 0 ALO 0 SWT
SW3 W 0 APW 0 SWT
.model SWT SW(RON=1k ROFF=2k VT=0 VH=0)
AIN [AHI ALO ASY APW ASH] [DHI DLO DSY DPW DSH] ADC
* The clock is high while CT is discharged.
AORS [DHI DSY] DSX ORG
ANLO DLO DLN INV1
ANDS [DSX DLN] DS ANDG
APU DONE PUP
ALCK DS DLO DONE NULL NULL CK NULL LATCH
ACKB CK CKD CKBUF
* The pulse ends when CT passes the error voltage; the latch waits for the next clock.
AORP [DPW DSH] DPX ORG
ANCK CKD CKN INV1
ANDP [DPX CKN] DPS ANDG
ALPW DPS CKD DONE NULL NULL PWM NULL LATCH
AFF FN CKD NULL NULL FQ FN TOGGLE
AORA [PWM DSH CKD FQ] LA ORG
AORB [PWM DSH CKD FN] LB ORG
AINA LA HA INV1
AINB LB HB INV1
ADO1 [CK] [CKA] DACCK
ADO2 [HA LA HB LB] [GHA GLA GHB GLB] DACG
RCKA CKA 0 1k
* Outputs: totem poles.
BOHA VC OUA I=exp(-11.08*(1-min(max((V(GHA)-0.7)/4.2,0),1)))*min(max((V(VC,OUA)-1.1)/2.7,0),0.6)
BOLA OUA GND I=exp(-11.08*(1-min(max((V(GLA)-0.7)/4.2,0),1)))*
+ pwl(V(OUA,GND),-1,-1,0,0,0.1875,29.3m,1.75,98.4m,2.045,299.5m,4.045,908m)
BOHB VC OUB I=exp(-11.08*(1-min(max((V(GHB)-0.7)/4.2,0),1)))*min(max((V(VC,OUB)-1.1)/2.7,0),0.6)
BOLB OUB GND I=exp(-11.08*(1-min(max((V(GLB)-0.7)/4.2,0),1)))*
+ pwl(V(OUB,GND),-1,-1,0,0,0.1875,29.3m,1.75,98.4m,2.045,299.5m,4.045,908m)
COUA OUA GND 50p
COUB OUB GND 50p
ROUA OUA GND 175k
ROUB OUB GND 175k
.model QN NPN
.model ADC adc_bridge(in_low=0 in_high=0 rise_delay=1n fall_delay=1n)
.model ORG d_or(rise_delay=1n fall_delay=1n)
.model ANDG d_and(rise_delay=1n fall_delay=1n)
.model INV1 d_inverter(rise_delay=1n fall_delay=1n)
.model PUP d_pullup
.model LATCH d_srlatch(ic=0 sr_delay=1n enable_delay=1n rise_delay=1n fall_delay=1n)
.model CKBUF d_buffer(rise_delay=75n fall_delay=125n)
.model TOGGLE d_dff(ic=0 clk_delay=10n rise_delay=1n fall_delay=1n)
.model DACCK dac_bridge(out_low=0 out_high=5.1 out_undef=0 t_rise=150n t_fall=250n)
.model DACG dac_bridge(out_low=0 out_high=5.1 out_undef=0 t_rise=400n t_fall=400n)
.ENDS SG3525A
`},
    };

    /**
     * The PWM controller that a value names.
     *
     * @param {String} value TL494, for example
     * @returns {Object|null} {whole, pins, lines}
     */
    const findController = (value) => {
        const name = String(value).trim().toUpperCase();
        if (!Object.prototype.hasOwnProperty.call(CONTROLLERS, name)) {
            return null;
        }
        const {pins, open, text} = CONTROLLERS[name];
        // Pins 1 to 8 go down on the left, and 9 to 16 up on the right.
        return {whole: name, lines: text.trim().split('\n'), pins: pins.split(',').map((pin, i) => ({number: i + 1, name: pin,
            x: i < 8 ? -5 : 5, y: i < 8 ? i - 4 : 11 - i, optional: open.split(' ').includes(pin), input: true, kind: 'analog'}))};
    };

    /**
     * The timer that a value names.
     *
     * @param {String} value UA555
     * @returns {Object|null} {whole, pins, lines}
     */
    const findTimer = (value) => (String(value).trim().toUpperCase() === TIMER.name ?
        {whole: TIMER.name, pins: TIMER.pins, lines: TIMER.text.trim().split('\n')} : null);

    return {NAMES: Object.keys(OPAMPS), find, findTimer, findController, CONTROLLERS: Object.keys(CONTROLLERS)};
});

})(defineAs("filter_ngspice/opamps"));
(function(define) {
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Finds the table of parameters that belongs to the model of a part. The tables are in vendor/ngspice/parameters, written by
 * tools/ngspice-wasm/parameters.mjs.
 *
 * @module     filter_ngspice/parameters
 * @copyright  2026 Adriano Ruseler
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define(['filter_ngspice/devices', 'filter_ngspice/schematic', 'filter_ngspice/models'], function(Devices, S, Models) {
    // Raise it when the tables change: browsers keep the old files.
    const VERSION = '1';
    // The tables of the transistor models, by the key of Devices.levels.
    const MOS = {'1': 'mos1', '2': 'mos2', '3': 'mos3', '6': 'mos6', '9': 'mos9', '4': 'bsim1', '5': 'bsim2',
        '8': 'bsim3', '8 3.2': 'bsim3v32', '8 3.1': 'bsim3v1', '8 3.0': 'bsim3v0',
        '14': 'bsim4', '14 4.7': 'bsim4v7', '14 4.6': 'bsim4v6', '14 4.5': 'bsim4v5',
        '10': 'b4soi', '55': 'b3soifd', '56': 'b3soidd', '57': 'b3soipd', '60': 'soi3', '68': 'hisim2',
        '73': 'hisimhv2', '73 1.24': 'hisimhv1'};
    const BJT = {'1': 'bjt', '4': 'vbic', '8': 'hicum2'};
    const JFET = {'1': 'jfet', '2': 'jfet2'};
    const MESFET = {'1': 'mes', '2': 'mesa', '3': 'mesa', '4': 'mesa', '5': 'hfet1', '6': 'hfet2'};
    const LEVELS = {NMOS: MOS, PMOS: MOS, NMOS4: MOS, PMOS4: MOS, NPN: BJT, PNP: BJT, NJF: JFET, PJF: JFET, NMF: MESFET,
        PMF: MESFET};
    const SINGLE = {D: 'd', LED: 'd', ZENER: 'd', NVDMOS: 'vdmos', PVDMOS: 'vdmos'};
    ['R', 'C', 'L', 'OPAMP', 'SW', 'CSW', 'K', 'T', 'LTRA', 'TXL', 'CPL', 'URC'].forEach((type) => {
        SINGLE[type] = type.toLowerCase();
    });

    /**
     * What to show for a part.
     *
     * @param {Object} part A part of the drawing
     * @returns {Object|null} {file, block, title, ptype, start}: start has the values that the board writes by itself
     */
    const find = (part) => {
        if (S.realOpamp(part) || (Models.find(part.type, part.value) || {}).lines) {
            // Its model is a whole circuit without values to change.
            return null;
        }
        if (part.type === 'XS') {
            const found = S.boxed(part);
            return found && {file: 'blocks', block: found.block.name, title: found.block.name, ptype: false,
                start: found.block.values};
        }
        const ptype = part.type[0] === 'P';
        if (!(part.type in LEVELS)) {
            const start = Devices.VALUES[part.type] || (part.type === 'ZENER' ? {BV: S.split(part).value} : {});
            return part.type in SINGLE ? {file: SINGLE[part.type], title: '', ptype, start} : null;
        }
        const {value, model} = S.split(part);
        const key = Devices.levelKey(part.type, S.readModel(model) || {});
        if (!key) {
            return null;
        }
        const simple = part.type.includes('MOS') ? {LAMBDA: '0.01'} : LEVELS[part.type] === BJT && {BF: value} || {};
        return {file: LEVELS[part.type][key], title: Devices.levels(part.type).find((l) => l.key === key).name, ptype,
            start: key === '1' ? simple : {}};
    };

    const loaded = {};
    const read = (folder, file) => {
        loaded[file] = loaded[file] || fetch(`${folder}/ngspice/parameters/${file}.json?v=${VERSION}`).then((answer) => {
            if (!answer.ok) {
                throw new Error(`${file}: ${answer.status}`);
            }
            return answer.json();
        }).catch((error) => {
            delete loaded[file];
            throw error;
        });
        return loaded[file];
    };

    /**
     * The rows of a table for the person's language.
     *
     * @param {Object} found What find() gave
     * @param {Object} content The content of the file
     * @param {String} language en, pt_br...
     * @returns {Array} [{name, text, unit, value, example, english}]: english is true for a text without translation
     */
    const rows = (found, content, language) => {
        const portuguese = /^pt/.test(language);
        return (found.block ? content[found.block] : content).map(([names, en, pt, unit, value, example]) => {
            const [first, ...others] = names.split(' ');
            const start = found.start[first];
            return {name: others.length ? `${first} (${others.join(', ')})` : first, text: portuguese && pt || en, unit,
                value: start === undefined ? [].concat(value)[found.ptype ? 1 : 0] || [].concat(value)[0] : start,
                example, english: portuguese && Boolean(en) && !pt};
        });
    };

    return {LEVELS, SINGLE, find, read, rows};
});

})(defineAs("filter_ngspice/parameters"));
(function(define) {
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Reads plot commands: plot v(in)-v(out) i(v1) vs v(in) title "Input" xlimit 0 1m ylimit 0 5
 *
 * @module     filter_ngspice/plots
 * @copyright  2026 Adriano Ruseler
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define([], function() {
    const WORDS = {title: 1, xlabel: 1, ylabel: 1, xlimit: 2, xl: 2, ylimit: 2, yl: 2};
    const JOINS = /^(gt|lt|ge|le|eq|ne|and|or|mod)$/i;

    // Text for ngspice, which knows only plain letters: a title such as "Divisor de tens\u00e3o" would stop it for ever.
    const plain = (text) => text.replace(/[\u00b5\u03bc]/g, 'u').replace(/[\u03a9\u2126]/g, 'ohm').normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '').replace(/[^\t\r\n -~]/g, '_');

    // Splits at spaces, but not inside brackets or quotes. Null when a bracket or quote is not closed.
    const split = (text) => {
        const list = [];
        let word = '';
        let depth = 0;
        let quote = '';
        for (const c of text) {
            if (quote) {
                quote = c === quote ? '' : quote;
            } else if (c === '"' || c === "'") {
                quote = c;
            } else if (c === '(' || c === '[') {
                depth++;
            } else if (c === ')' || c === ']') {
                depth--;
            }
            if (/\s/.test(c) && !quote && depth === 0) {
                if (word) {
                    list.push(word);
                }
                word = '';
            } else {
                word += c;
            }
            if (depth < 0) {
                return null;
            }
        }
        return depth || quote ? null : list.concat(word || []);
    };

    // The unit of an expression, where it is clear. Empty otherwise.
    // eslint-disable-next-line complexity
    const unitOf = (expression) => {
        const e = expression.toLowerCase().replace(/\s+/g, '');
        if (/\b(gt|lt|ge|le|eq|ne|and|or|not|mod)\b/i.test(expression)) {
            return '';
        }
        if (/^(db\(.*\)|[vi]db\([\w,]+\))$/.test(e)) {
            return 'dB';
        }
        if (/^-?(c?ph|phase|[vi]p)\(.*\)$/.test(e)) {
            return '\u00b0';
        }
        if (e === 'onoise_spectrum') {
            return 'V/\u221aHz';
        }
        if (/^(time|frequency)$/.test(e)) {
            return e === 'time' ? 's' : 'Hz';
        }
        if (/\b(?!abs|mag|real|imag|re|im|mean|avg|v|i|vm|im)[a-z_]\w*\(|\^/.test(e)) {
            return '';
        }
        const volts = (e.match(/\bvm?\(/g) || []).length;
        const amps = (e.match(/\bi\(|@\w+\[i\w?\]/g) || []).length;
        const [times, over] = [e.includes('*'), e.includes('/')];
        if (volts && !amps) {
            return volts > 1 && (times || over) || /\/.*v\(/.test(e) ? '' : 'V';
        }
        if (amps && !volts) {
            return amps > 1 && (times || over) || /\/.*(i\(|@)/.test(e) ? '' : 'A';
        }
        if (volts === 1 && amps === 1) {
            if (times && !over) {
                return 'W';
            }
            if (over && !times) {
                return /v\(.*\/.*(i\(|@)/.test(e) ? '\u03a9' : 'S';
            }
        }
        return '';
    };

    // eslint-disable-next-line complexity
    const readPlot = (text) => {
        // The program ngspice takes > and < for files, but knows the words gt and lt.
        const swap = {'>=': ' ge ', '<=': ' le ', '<>': ' ne ', '>': ' gt ', '<': ' lt '};
        const words = split(text.replace(/("[^"]*"|'[^']*')|>=|<=|<>|>|</g, (m, quoted) => quoted || swap[m])
            .replace(/("[^"]*"|'[^']*')|[^"']+/g, (m, quoted) => quoted || plain(m)));
        if (!words) {
            return null;
        }
        if (/^(tran|ac|dc|op|noise)$/i.test(words[0] || '')) {
            words.shift();
        }
        const plot = {expressions: [], vs: ''};
        const lists = [[], []];
        let side = 0;
        while (words.length) {
            const word = words.shift();
            const key = word.toLowerCase();
            if (WORDS[key]) {
                const values = words.splice(0, WORDS[key]).map((v) => v.replace(/^["']|["']$/g, ''));
                if (values.length < WORDS[key]) {
                    return null;
                }
                plot[{xl: 'xlimit', yl: 'ylimit'}[key] || key] = WORDS[key] === 2 ? values : values[0];
            } else if (key === 'vs') {
                side = 1;
            } else if (!/^\([-+\d.,e\s]*\)$/i.test(word) || JOINS.test(lists[side].slice(-1)[0] || '')) {
                // "v(a) - v(b)" is one expression, as in ngspice.
                const list = lists[side];
                const last = list[list.length - 1];
                if (last !== undefined && (/[-+*/^,]$/.test(last) || /^[-+*/^,]/.test(word) || JOINS.test(word) ||
                        JOINS.test(last.split(' ').pop()))) {
                    list[list.length - 1] = `${last} ${word}`;
                } else {
                    list.push(word);
                }
            }
        }
        plot.expressions = lists[0];
        plot.vs = lists[1][0] || '';
        // Only what an expression needs: each one becomes part of a command of ngspice.
        const good = lists[0].concat(lists[1]).every((e) => /^[\w\s.()+\-*/^,@#[\]]+$/.test(e));
        return good && lists[0].length && lists[0].length <= 12 && lists[1].length === side ? plot : null;
    };

    // Takes the plot commands out of a netlist. The first line of a netlist is its title.
    const read = (netlist) => {
        const plots = [];
        const wrong = [];
        // An empty comment takes the place of a plot command, so that ngspice counts the lines as the person sees them.
        const rest = netlist.split(/\r?\n/).map((line, i) => {
            const m = i ? /^\s*\.?plot(?:\s+(.*))?$/i.exec(line) : null;
            if (m) {
                const plot = readPlot((m[1] || '').trim());
                if (plot && plots.length < 10) {
                    plots.push(plot);
                } else {
                    wrong.push(line.trim());
                }
            }
            return m ? '*' : line;
        });
        return {netlist: plain(rest.join('\n')), plots, wrong};
    };

    return {read, unitOf};
});

})(defineAs("filter_ngspice/plots"));
(function(define) {
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Circuits as drawings: reading and writing them, finding the nodes and writing the SPICE netlist. No page code here.
 *
 * A drawing is text, one item per line, with grid coordinates:
 *   part TYPE NAME X Y TURN VALUE     TURN is 0 to 3 quarter turns, followed by m when mirrored.
 *                                     VALUE can end in | and model values: 200 | IS=1e-14 VAF=100
 *                                     The VALUE of an IC is its model and gate: 74HC00 2
 *   wire X1 Y1 X2 Y2 h|v              h: horizontal first, v: vertical first
 *   .tran 10u 5m                      the analysis
 *   spice .meas tran top MAX v(out)   an extra line for the simulation in the browser. Never used for grading.
 *
 * @module     filter_ngspice/schematic
 * @copyright  2026 Adriano Ruseler
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define(['filter_ngspice/logic', 'filter_ngspice/devices', 'filter_ngspice/opamps',
    'filter_ngspice/models'], function(Logic, Devices, Opamps, Models) {
    const WIDTH = 40;
    const HEIGHT = 22;

    // Pins are in SPICE order. Boxes are the area to grab: left, top, right, bottom.
    const LINE = [[-2, 0], [2, 0]];
    const BAR = [-1.4, -0.8, 1.4, 0.8];
    const ROUND = [-1, -1.4, 1, 1.4];
    const THREE = [-1.3, -1.4, 1.4, 1.4];
    const TYPES = {
        R: {prefix: 'R', value: '1k', pins: LINE, box: BAR,
            path: 'M-40 0H-18L-15 -8L-9 8L-3 -8L3 8L9 -8L15 8L18 0H40'},
        C: {prefix: 'C', value: '1u', pins: LINE, box: BAR, path: 'M-40 0H-5M5 0H40M-5 -14V14M5 -14V14'},
        L: {prefix: 'L', value: '10m', pins: LINE, box: BAR,
            path: 'M-40 0H-24a6 8 0 0 1 12 0a6 8 0 0 1 12 0a6 8 0 0 1 12 0a6 8 0 0 1 12 0H40'},
        V: {prefix: 'V', value: '5', pins: [[0, -2], [0, 2]], box: ROUND,
            path: 'M0 -40V-16M0 16V40M-16 0a16 16 0 1 0 32 0a16 16 0 1 0 -32 0M-4 -7H4M0 -11V-3M-4 7H4'},
        I: {prefix: 'I', value: '1m', pins: [[0, 2], [0, -2]], box: ROUND,
            path: 'M0 -40V-16M0 16V40M-16 0a16 16 0 1 0 32 0a16 16 0 1 0 -32 0M0 9V-9M-5 -3L0 -9L5 -3'},
        GND: {prefix: '', value: '', pins: [[0, 0]], box: [-0.6, 0.2, 0.6, 1.1], path: 'M0 0V10M-12 10H12M-8 15H8M-3 20H3'},
        LABEL: {prefix: '', value: 'out', pins: [[0, 0]], box: [0.2, -1.1, 2.2, -0.2], path: 'M0 0L6 -6'},
        AM: {prefix: 'VA', value: '', pins: LINE, box: [-1, -1, 1, 1],
            path: 'M-40 0H-14M14 0H40M-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0M-5 6L0 -7L5 6M-3 2H3'},
        D: {prefix: 'D', value: '', pins: LINE, box: BAR, path: 'M-40 0H-10M10 0H40M-10 -10V10L10 0ZM10 -10V10'},
        LED: {prefix: 'D', value: '', pins: LINE, box: BAR,
            path: 'M-40 0H-10M10 0H40M-10 -10V10L10 0ZM10 -10V10M-2 -12L6 -20M2 -20H6V-16M6 -9L14 -17M10 -17H14V-13'},
        ZENER: {prefix: 'D', value: '5.1', pins: LINE, box: BAR,
            path: 'M-40 0H-10M10 0H40M-10 -10V10L10 0ZM5 -13L10 -10V10L15 13'},
        NPN: {prefix: 'Q', value: '200', pins: [[1, -2], [-2, 0], [1, 2]], box: THREE,
            path: 'M-40 0H-8M-8 -14V14M-8 -6L20 -20V-40M-8 6L20 20V40', fill: 'M15 17.5L5.2 17.1L8.7 9.9Z'},
        PNP: {prefix: 'Q', value: '200', pins: [[1, -2], [-2, 0], [1, 2]], box: THREE,
            path: 'M-40 0H-8M-8 -14V14M-8 -6L20 -20V-40M-8 6L20 20V40', fill: 'M-5 7.5L1.2 15.1L4.8 7.9Z'},
        NMOS: {prefix: 'M', value: 'VTO=1 KP=2m', pins: [[1, -2], [-2, 0], [1, 2]], box: THREE,
            path: 'M-40 0H-12M-12 -12V12M-6 -16V16M-6 -12H20V-40M-6 12H20V40', fill: 'M12 12L3 8V16Z'},
        PMOS: {prefix: 'M', value: 'VTO=-1 KP=2m', pins: [[1, -2], [-2, 0], [1, 2]], box: THREE,
            path: 'M-40 0H-12M-12 -12V12M-6 -16V16M-6 -12H20V-40M-6 12H20V40', fill: 'M-4 12L5 8V16Z'},
        OPAMP: {prefix: 'XU', value: '15', pins: [[-3, 1], [-3, -1], [3, 0]], box: [-1.9, -1.9, 1.4, 1.9],
            path: 'M-40 -40V40L40 0ZM-60 -20H-40M-60 20H-40M40 0H60M-34 -20H-24M-34 20H-24M-29 15V25'},
        // The 555. shapeOf() gives the real box with its eight pins; this is for the button.
        TIMER: {prefix: 'XT', value: 'UA555', pins: [[-2, -1], [-2, 1], [2, 0]], box: [-1.4, -1.6, 1.4, 1.6],
            path: 'M-28 -32H28V32H-28ZM-40 -20H-28M-40 20H-28M28 0H40' +
                'M-10 -7H-18V-1H-11V7H-18M4 -7H-4V-1H3V7H-4M18 -7H10V-1H17V7H10'},
        // A PWM controller. shapeOf() gives the real box with its 16 pins.
        PWM: {prefix: 'XP', value: 'TL494', pins: [[-2, -1], [-2, 1], [2, 0]], box: [-1.4, -1.6, 1.4, 1.6],
            path: 'M-28 -32H28V32H-28ZM-40 -20H-28M-40 20H-28M28 0H40M-20 8V-8H-12V8H-6V-8H8V8H14V-8H18V8H20'},
        // One gate of a digital chip. shapeOf() gives the real pins; these are for the button.
        IC: {prefix: 'XIC', value: '74HC00', pins: [[-2, -1], [-2, 1], [2, 0]], box: [-1.2, -1.6, 1.2, 1.6],
            path: 'M-24 -32H24V32H-24ZM-40 -20H-24M-40 20H-24M24 0H40'},
    };
    Object.assign(TYPES, Devices.TYPES);

    // Model values used when a part has none of its own, and what else can be set.
    const MODELS = {
        R: {preset: '', example: 'TC1=0.001 TC2=0'},
        C: {preset: '', example: 'IC=2'},
        L: {preset: '', example: 'IC=1m'},
        D: {preset: 'IS=1e-14 N=1 RS=0.5', example: 'IS=2.5n N=1.75 RS=0.6 CJO=4p TT=20n BV=100'},
        LED: {preset: 'IS=1e-19 N=1.8 RS=2', example: 'IS=1e-22 N=2 RS=5 CJO=20p'},
        ZENER: {preset: 'IS=1e-14 N=1 RS=1 IBV=5m', example: 'RS=5 IBV=1m CJO=100p'},
        NPN: {preset: 'IS=1e-14 VAF=100', example: 'IS=1e-14 VAF=75 IKF=0.3 RB=10 CJE=25p CJC=8p TF=0.4n'},
        PNP: {preset: 'IS=1e-14 VAF=100', example: 'IS=1e-14 VAF=75 IKF=0.3 RB=10 CJE=25p CJC=8p TF=0.4n'},
        NMOS: {preset: 'VTO=1 KP=2m', example: 'VTO=1 KP=100u W=10u L=1u LAMBDA=0.02 CGSO=1n'},
        PMOS: {preset: 'VTO=-1 KP=2m', example: 'VTO=-1 KP=40u W=20u L=1u LAMBDA=0.02 CGSO=1n'},
        OPAMP: {preset: 'GAIN=1e5', example: 'GAIN=2e5 GBW=1meg SR=5e5 RIN=2meg ROUT=75 VOS=1m'},
    };

    Object.assign(MODELS, Devices.MODELS);

    // The values of a resistor, capacitor or inductor that belong to the part. The others need a .model line.
    const OWN = {
        R: ['AC', 'TEMP', 'DTEMP', 'L', 'W', 'M', 'TC', 'TC1', 'TC2', 'TCE', 'BV_MAX', 'SCALE', 'NOISY', 'NOISE'],
        C: ['IC', 'TEMP', 'DTEMP', 'L', 'W', 'M', 'TC1', 'TC2', 'BV_MAX', 'SCALE'],
        L: ['IC', 'TEMP', 'DTEMP', 'NT', 'M', 'TC1', 'TC2', 'SCALE'],
    };
    // The model values that replace the value of the part.
    const GIVEN = {R: ['RSH', 'R', 'RES'], C: ['CAP', 'CJ', 'COX', 'DI'], L: ['IND', 'NT']};

    // Types without a number of their own: a MOSFET is described only by its model values.
    const onlyModel = (type) => type === 'NMOS' || type === 'PMOS' || type in Devices.MODELS;

    // The two halves of a value: "200 | VAF=100". The value of a MOSFET is only its model. The name of a real part stands for
    // its values.
    const split = (part) => {
        const real = Models.find(part.type, part.value);
        if (real) {
            return {value: real.value, model: real.text};
        }
        const [value, ...model] = part.value.split('|');
        return onlyModel(part.type) ? {value: '', model: part.value.replace('|', ' ').trim()} :
            {value: value.trim(), model: model.join(' ').trim()};
    };

    const join = (part, value, model) => {
        const m = model.replace(/(\d),(\d)/g, '$1.$2').replace(/[\u00b5\u03bc]/g, 'u')
            .replace(/\s*=\s*/g, '=').replace(/[\s,;|]+/g, ' ').trim();
        if (onlyModel(part.type)) {
            return m || MODELS[part.type].preset;
        }
        return !m || MODELS[part.type] && m === MODELS[part.type].preset ? value : `${value} | ${m}`.trim();
    };

    // Reads NAME=NUMBER pairs into an object with upper case names. Null when there is anything else.
    const readModel = (text) => {
        const values = {};
        const good = text.split(/\s+/).filter((w) => w).every((w) => {
            const m = /^([a-z]\w*)=([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?[a-z]*|\d+\.\d+\.\d+)$/i.exec(w);
            if (m) {
                values[m[1].toUpperCase()] = m[2];
            }
            return m;
        });
        return good ? values : null;
    };

    // A SPICE number: 10u, 4.7k, 1meg.
    const spiceNumber = (text) => {
        const m = /^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(meg|mil|[tgkmunpf])?/i.exec(text || '');
        const scale = {t: 1e12, g: 1e9, meg: 1e6, k: 1e3, mil: 25.4e-6, m: 1e-3, u: 1e-6, n: 1e-9, p: 1e-12, f: 1e-15};
        return m ? Number(m[1]) * (m[2] ? scale[m[2].toLowerCase()] : 1) : NaN;
    };

    // What people write by hand, as SPICE reads it: 4,7k, 10 µF, 1 MΩ. In SPICE 1M is a milli and 1F a femto.
    const cleanNumber = (text) => {
        let t = String(text).trim().replace(/(\d),(\d)/g, '$1.$2').replace(/[\u00b5\u03bc]/g, 'u')
            .replace(/\s*(ohms?|[\u03a9\u2126]|hz)$/i, '');
        t = t.replace(/^([\d.eE+-]+)\s+(?=[a-z])/i, '$1').replace(/^([\d.]+(?:e[+-]?\d+)?[tgkmunp]?)[FHVAs]$/i, '$1');
        return t.replace(/^([\d.]+)M$/, '$1meg');
    };

    const turn = (part, point) => {
        let [x, y] = point;
        x = part.mirror ? -x : x;
        for (let i = 0; i < part.turn; i++) {
            [x, y] = [-y, x];
        }
        return [part.x + x, part.y + y];
    };

    // The rows of pins on one side of a chip. Two pins leave a row free between them.
    const rows = (count) => Array.from({length: count}, (_, i) => (count === 2 ? 2 * i - 1 : i - Math.floor(count / 2)));

    // The pins and outline of a part. A chip is a box with the inputs on the left and the outputs on the right, by pin number.
    const shapes = {};
    // A block of XSPICE has the names of its pins inside, so it is wider.
    const blockShape = (found) => {
        const {block, pins} = found;
        if (!shapes[block.name]) {
            const side = (list, x) => rows(list.length).map((y) => [x, y]);
            const places = side(block.ins, -3).concat(side(block.outs, 3));
            const ys = places.map((p) => p[1]);
            const [top, bottom] = [Math.min(...ys) - 0.7, Math.max(...ys) + 0.7];
            shapes[block.name] = {prefix: TYPES.XS.prefix, value: TYPES.XS.value, pins: pins.map((p, i) => places[i]),
                box: [-2.2, top, 2.2, bottom], path: `M-44 ${top * 20}H44V${bottom * 20}H-44Z` +
                    places.map(([x, y]) => `M${x * 20} ${y * 20}H${Math.sign(x) * 44}`).join('')};
        }
        return shapes[block.name];
    };

    // The real op-amp that a part is, or null. Its value is the name of the model instead of a voltage.
    const realOpamp = (part) => (part.type === 'OPAMP' ? Opamps.find(part.value) : null);

    // A real op-amp has pins for its supply too: the positive one above, on the side of the inverting input.
    const REAL = Object.assign({}, TYPES.OPAMP, {pins: TYPES.OPAMP.pins.concat([[0, -2], [0, 2]]),
        path: `${TYPES.OPAMP.path}M0 -40V-20M0 40V20`});

    const timerShape = (pins) => {
        shapes.timer = shapes.timer || Object.assign({}, TYPES.TIMER, {pins: pins.map((p) => [p.x, p.y]), box: [-3, -3, 3, 3],
            path: 'M-60 -60H60V60H-60Z' + pins.map(({x, y}) => `M${x * 20} ${y * 20}` +
                (Math.abs(x) === 4 ? `H${x * 15}` : `V${y * 15}`)).join('')});
        return shapes.timer;
    };

    // Both controllers have the same places for their pins.
    const controllerShape = (pins) => {
        shapes.controller = shapes.controller || Object.assign({}, TYPES.PWM, {pins: pins.map((p) => [p.x, p.y]),
            box: [-4, -4.8, 4, 3.8],
            path: 'M-80 -96H80V76H-80Z' + pins.map(({x, y}) => `M${x * 20} ${y * 20}H${x * 16}`).join('')});
        return shapes.controller;
    };

    const shapeOf = (part) => {
        const controller = part.type === 'PWM' && Opamps.findController(part.value);
        if (controller) {
            return controllerShape(controller.pins);
        }
        const timer = part.type === 'TIMER' && Opamps.findTimer(part.value);
        if (timer) {
            return timerShape(timer.pins);
        }
        if (realOpamp(part)) {
            return REAL;
        }
        const block = part.type === 'XS' ? Devices.find(part.value) : null;
        if (block) {
            return blockShape(block);
        }
        const found = part.type === 'IC' ? Logic.find(part.value) : null;
        if (!found) {
            return TYPES[part.type];
        }
        const key = `${found.chip.name} ${found.gate}`;
        if (!shapes[key]) {
            const places = {};
            [true, false].forEach((input) => {
                const side = found.pins.filter((p) => p.input === input).sort((a, b) => a.number - b.number);
                const ys = rows(side.length);
                side.forEach((p, i) => {
                    places[p.name] = [input ? -2 : 2, ys[i]];
                });
            });
            const pins = found.pins.map((p) => places[p.name]);
            const ys = pins.map((p) => p[1]);
            const [top, bottom] = [Math.min(...ys) - 0.6, Math.max(...ys) + 0.6];
            shapes[key] = {prefix: TYPES.IC.prefix, value: TYPES.IC.value, pins, box: [-1.2, top, 1.2, bottom],
                path: `M-24 ${top * 20}H24V${bottom * 20}H-24Z` + pins.map(([x, y]) => `M${x * 20} ${y * 20}H${x * 12}`).join('')};
        }
        return shapes[key];
    };

    const pinsOf = (part) => shapeOf(part).pins.map((p) => turn(part, p));

    const boxOf = (part) => {
        const b = shapeOf(part).box;
        const [p, q] = [turn(part, [b[0], b[1]]), turn(part, [b[2], b[3]])];
        return [Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[0], q[0]), Math.max(p[1], q[1])];
    };

    const same = (p, q) => p[0] === q[0] && p[1] === q[1];

    // The points of a wire, with its corner.
    const wirePath = (w) => {
        const corner = w.first === 'v' ? [w.a[0], w.b[1]] : [w.b[0], w.a[1]];
        return same(corner, w.a) || same(corner, w.b) ? [w.a, w.b] : [w.a, corner, w.b];
    };

    const distance = (p, a, b) => {
        const length = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2;
        const t = length ? Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / length)) : 0;
        return Math.hypot(p[0] - a[0] - t * (b[0] - a[0]), p[1] - a[1] - t * (b[1] - a[1]));
    };

    const wireDistance = (w, p) => {
        const path = wirePath(w);
        return Math.min(...path.slice(1).map((b, i) => distance(p, path[i], b)));
    };

    // The corner that stays clear of the pins and parts in the way.
    const chooseCorner = (circuit, w) => {
        const cost = (first) => {
            const wire = {a: w.a, b: w.b, first};
            let sum = 0;
            circuit.parts.forEach((part) => {
                pinsOf(part).forEach((p) => {
                    sum += !same(p, w.a) && !same(p, w.b) && wireDistance(wire, p) < 0.01 ? 20 : 0;
                });
                const [l, t, r, b] = boxOf(part);
                const path = wirePath(wire);
                path.slice(1).forEach((q, i) => {
                    const p = path[i];
                    if (Math.max(p[0], q[0]) > l && Math.min(p[0], q[0]) < r &&
                            Math.max(p[1], q[1]) > t && Math.min(p[1], q[1]) < b) {
                        sum += 5;
                    }
                });
            });
            return sum;
        };
        w.first = cost('v') < cost('h') ? 'v' : 'h';
        return w;
    };

    // Splits wires where a pin or another wire ends on them, and drops empty, double and shorting wires.
    const tidy = (circuit) => {
        const points = [].concat(...circuit.parts.map(pinsOf), ...circuit.wires.map((w) => [w.a, w.b]));
        let wires = circuit.wires;
        points.forEach((p) => {
            wires = [].concat(...wires.map((w) => (same(p, w.a) || same(p, w.b) || wireDistance(w, p) > 0.01 ? [w] :
                [{a: w.a, b: p, first: w.first}, {a: p, b: w.b, first: w.first}])));
        });
        const seen = new Set();
        circuit.wires = wires.filter((w) => {
            const path = wirePath(w);
            const key = [String(w.a), String(w.b)].sort().join(' ') + (path.length > 2 ? ' ' + path[1] : '');
            // A straight wire from one pin of a part to its other pin runs through the part.
            const through = path.length === 2 && circuit.parts.some((part) => {
                const pins = pinsOf(part);
                return pins.length === 2 && pins.some((p) => same(p, w.a)) && pins.some((p) => same(p, w.b));
            });
            if (same(w.a, w.b) || seen.has(key) || through) {
                return false;
            }
            seen.add(key);
            return true;
        });
        return circuit;
    };

    // A chip or a block, which have inputs and outputs. Null for other parts.
    const FINDERS = {IC: Logic.find, XS: Devices.find, TIMER: Opamps.findTimer, PWM: Opamps.findController};
    const boxed = (part) => (FINDERS[part.type] ? FINDERS[part.type](part.value) : null);

    // The places of the pins of a part after a change, in the old order. Of another chip the first input takes the place of the
    // first input, and the first output that of the first output.
    const samePins = (old, part) => {
        const pins = pinsOf(part);
        const [a, b] = [old, part].map(boxed);
        if (!a || !b) {
            return pins;
        }
        const [from, to] = [a, b].map((f) => f.pins.filter((p) => p.input).length);
        const inputs = pins.slice(0, to);
        return a.pins.map((p, i) => (p.input ? inputs[i] : pins[to + i - from]));
    };

    // Moves or turns a part, or gives it another value. The wires on its pins follow. Another chip can have fewer pins.
    const change = (circuit, part, values) => {
        const old = Object.assign({}, part);
        const before = pinsOf(part);
        const others = [].concat(...circuit.parts.filter((p) => p !== part).map(pinsOf));
        before.forEach((p) => {
            if (others.some((q) => same(p, q))) {
                circuit.wires.push({a: p, b: p, first: 'h', fixed: true});
            }
        });
        Object.assign(part, values);
        const after = samePins(old, part);
        circuit.wires.forEach((w) => {
            const [i, j] = [w.a, w.b].map((p) => before.findIndex((q) => same(p, q)));
            if (i >= 0 && after[i] && !w.fixed) {
                w.a = after[i];
            }
            if (j >= 0 && after[j]) {
                w.b = after[j];
            }
            delete w.fixed;
            if (i >= 0 || j >= 0) {
                w.moved = true;
            }
        });
        circuit.wires.filter((w) => w.moved).forEach((w) => {
            delete w.moved;
            chooseCorner(circuit, w);
        });
        return circuit;
    };

    const parse = (text) => {
        const circuit = {parts: [], wires: [], analysis: '.op', commands: []};
        const inside = (x, y) => Number.isInteger(x) && Number.isInteger(y) && x >= 0 && y >= 0 && x <= WIDTH && y <= HEIGHT;
        String(text).split(/\r?\n/).forEach((raw) => {
            const line = raw.trim();
            const words = line.split(/\s+/);
            if (line[0] === '.') {
                circuit.analysis = line;
            } else if (words[0] === 'spice' && words.length > 1) {
                circuit.commands.push(line.slice(5).trim());
            } else if (words[0] === 'part' && Object.keys(TYPES).includes(words[1]) && inside(+words[3], +words[4])) {
                circuit.parts.push({type: words[1], name: words[2], x: +words[3], y: +words[4],
                    turn: Math.abs(parseInt(words[5], 10) || 0) % 4, mirror: /m/.test(words[5] || ''),
                    value: words.slice(6).join(' ')});
            } else if (words[0] === 'wire' && inside(+words[1], +words[2]) && inside(+words[3], +words[4])) {
                circuit.wires.push({a: [+words[1], +words[2]], b: [+words[3], +words[4]], first: words[5] === 'v' ? 'v' : 'h'});
            }
        });
        return tidy(circuit);
    };

    const serialize = (circuit) => [
        ...circuit.parts.map((p) =>
            `part ${p.type} ${p.name || '-'} ${p.x} ${p.y} ${p.turn}${p.mirror ? 'm' : ''} ${p.value}`.trim()),
        ...circuit.wires.map((w) => `wire ${w.a.join(' ')} ${w.b.join(' ')} ${w.first}`),
        ...(circuit.commands || []).map((c) => `spice ${c}`),
        circuit.analysis,
    ].join('\n');

    const freeName = (circuit, type) => {
        const prefix = TYPES[type].prefix;
        if (!prefix) {
            return '-';
        }
        const used = circuit.parts.map((p) => p.name.toUpperCase());
        let n = 1;
        while (used.includes(prefix + n)) {
            n++;
        }
        return prefix + n;
    };

    // Joins pins and wires into nodes. Returns name(point) and the list of nets with their points.
    const findNodes = (circuit) => {
        const parent = {};
        const find = (k) => {
            parent[k] = parent[k] || k;
            while (parent[k] !== k) {
                k = parent[k];
            }
            return k;
        };
        const connect = (p, q) => {
            parent[find(String(p))] = find(String(q));
        };
        circuit.wires.forEach((w) => connect(w.a, w.b));
        const names = {};
        const labelName = (value) => {
            const name = value.trim().replace(/[^A-Za-z0-9_]/g, '_').toLowerCase();
            return name === 'gnd' ? '0' : name;
        };
        circuit.parts.forEach((part) => {
            pinsOf(part).forEach((p) => find(String(p)));
            const name = {GND: () => '0', LABEL: () => labelName(part.value)}[part.type] || (() => '');
            if (name()) {
                connect(pinsOf(part)[0], 'name ' + name());
            }
        });
        const labels = circuit.parts.filter((p) => p.type === 'LABEL').map((p) => labelName(p.value)).filter((n) => n);
        // Ground wins over a label on the same net; otherwise the first label names the net.
        labels.reverse().forEach((n) => {
            names[find('name ' + n)] = n;
        });
        names[find('name 0')] = '0';
        let count = 0;
        const name = (p) => {
            const root = find(String(p));
            while (!names[root]) {
                count++;
                names[root] = labels.includes('n' + count) ? '' : 'n' + count;
            }
            return names[root];
        };
        return {name, labels};
    };

    // Writes the .model line of a semiconductor. extra: values from other fields, unless the model sets them.
    const modelLine = (part, model, extra) => {
        const kind = {D: 'D', LED: 'D', ZENER: 'D', NVDMOS: 'VDMOS', PVDMOS: 'VDMOS'}[part.type] || part.type.replace('4', '');
        const channel = {NVDMOS: 'nchan ', PVDMOS: 'pchan '}[part.type] || '';
        const values = Object.assign({}, extra, model);
        return `${kind}(${channel}${Object.keys(values).map((k) => `${k}=${values[k]}`).join(' ')})`;
    };

    // An op-amp as a subcircuit. Without GBW it is fast and only limited in voltage. With GBW it has one pole and a slew rate.
    const opampLines = (name, limit, model) => {
        const get = (key, preset) => (model[key] === undefined ? preset : spiceNumber(model[key]));
        const [gain, offset, rout] = [get('GAIN', 1e5), get('VOS', 0) + 1e-5, get('ROUT', 0)];
        const input = `(V(plus)-V(minus)+${offset})`;
        const lines = [`.subckt ${name} plus minus out`];
        if (model.RIN !== undefined) {
            lines.push(`RIN plus minus ${get('RIN')}`);
        }
        if (model.GBW !== undefined) {
            const speed = 2 * Math.PI * get('GBW');
            const slew = get('SR', speed * limit * 10);
            lines.push(`B1 0 y I=${slew * 1e-9}*tanh(${speed / slew}*${input})`, 'C1 y 0 1n', `R1 y 0 ${gain / speed / 1e-9}`,
                'D1 y high CLAMP', `V1 high 0 ${limit}`, 'D2 low y CLAMP', `V2 low 0 ${-limit}`, '.model CLAMP D(IS=1e-12 N=0.05)');
        } else {
            // The function tanh bends well below the limit, which matters only when the gain is low: then a sharper corner is used.
            const x = `${gain}*${input}/${limit}`;
            const output = gain < 1e4 ? `${gain}*${input}/(1+abs(${x})^20)^0.05` : `${limit}*tanh(${x})`;
            lines.push(`B1 x 0 V=${output}`, 'R1 x y 1', 'C1 y 0 10n');
        }
        lines.push(`E1 ${rout > 0 ? 'z' : 'out'} 0 y 0 1`);
        if (rout > 0) {
            lines.push(`ROUT z out ${rout}`);
        }
        return lines.concat('.ends');
    };

    // Chips and digital blocks as lines of a netlist. Between them a node is digital, and a bridge gives its voltage under the
    // usual name. That keeps a chain of chips digital, and shows a node that has no other part on it.
    const digitalLines = (parts, nodes, isAnalog, isUsed) => {
        const found = parts.map((p) => ({part: p, box: boxed(p), nodes: pinsOf(p).map(nodes.name)}));
        const kind = (pin) => pin.kind || 'digital';
        const driven = new Set();
        found.forEach(({box, nodes: n}) => n.forEach((name, i) => {
            if (!box.pins[i].input && kind(box.pins[i]) === 'digital' && !isAnalog(name)) {
                driven.add(name);
            }
        }));
        const lines = [];
        found.forEach(({part, box, nodes: n}) => {
            const names = n.map((name, i) => (driven.has(name) && kind(box.pins[i]) === 'digital' ? `${name}#` : name));
            if (box.chip) {
                lines.push(`${part.name} ${names.join(' ')} ${box.chip.name}`);
            } else {
                lines.push(...Devices.blockLines(part.name, box, names.map((name, i) =>
                    (box.pins[i].optional && !isUsed(n[i]) && n[i] !== '0' ? null : name))));
            }
        });
        const shown = Array.from(driven).filter(isUsed);
        if (shown.length) {
            // The bridges that ngspice adds by itself have names with auto_ too.
            lines.push(...shown.map((name) => `auto_${name} [${name}#] [${name}] BRIDGE74`),
                '.model BRIDGE74 dac_bridge(out_low=0 out_high={vcc} out_undef={vcc/2} t_rise=1n t_fall=1n)');
        }
        const chips = Array.from(new Set(found.filter((f) => f.box.chip).map((f) => f.box.chip.name)));
        return lines.concat(...chips.map((name) => Logic.CHIPS[name].lines()));
    };

    // Returns {netlist, problems}. A problem is [text key, part name]. The extra lines are included only when asked for,
    // so that the grading service can never run them.
    const netlist = (circuit, withCommands) => {
        const nodes = findNodes(circuit);
        const real = circuit.parts.filter((p) => p.type !== 'GND' && p.type !== 'LABEL');
        const problems = [];
        const pinCount = {};
        const analog = new Set(['0']);
        real.forEach((p) => pinsOf(p).forEach((q, i) => {
            const n = nodes.name(q);
            pinCount[n] = (pinCount[n] || 0) + 1;
            const box = boxed(p);
            if (!box || (box.pins[i].kind || 'digital') === 'analog') {
                analog.add(n);
            }
        }));
        const isUsed = (node) => pinCount[node] > 1 || nodes.labels.includes(node);
        const digital = [];
        if (!real.length) {
            problems.push(['noparts', '']);
        } else if (!pinCount['0']) {
            problems.push(['noground', '']);
        }
        const lines = [];
        const models = {};
        const seen = new Set();
        // eslint-disable-next-line complexity
        real.forEach((p) => {
            // A drawing sent to a server can be forged: a resistor called V9 would be a source in SPICE.
            if (!new RegExp(`^${TYPES[p.type].prefix}\\w*$`, 'i').test(p.name) || seen.has(p.name.toUpperCase())) {
                problems.push(['badname', p.name]);
                return;
            }
            seen.add(p.name.toUpperCase());
            const n = pinsOf(p).map(nodes.name);
            const box = boxed(p);
            if (['IC', 'XS', 'TIMER', 'PWM'].includes(p.type) && !box) {
                problems.push(['badvalue', p.name]);
                return;
            }
            // An output of a chip or a block can stay open.
            const canStayOpen = (i) => box && (!box.pins[i].input || box.pins[i].optional);
            if (n.some((node, i) => node !== '0' && !isUsed(node) && !canStayOpen(i))) {
                problems.push(['openpin', p.name]);
            }
            if (box && box.whole) {
                // Without this method of integration the output has a ripple that the real chip has not.
                models[box.whole] = ['.options method=gear', ...box.lines];
                lines.push(`${p.name} ${n.join(' ')} ${box.whole}`);
                return;
            }
            if (box) {
                if (box.pins.every((pin) => pin.kind === 'analog')) {
                    lines.push(...Devices.blockLines(p.name, box, n.map((node, i) =>
                        (box.pins[i].optional && !isUsed(node) && node !== '0' ? null : node))));
                } else {
                    digital.push(p);
                }
                return;
            }
            if (p.type in Devices.VALUES || 'EFGHB'.includes(p.type)) {
                const own = p.type in Devices.VALUES ? Devices.readPairs(p.value, true) : {};
                const number = cleanNumber(p.value);
                // Only what a formula needs: no other line can follow, and no file can be read.
                const good = p.type === 'B' ? /^[VI]\s*=[\w\s().,+*/^<>=!&|?:-]+$/i.test(p.value) :
                    own && (p.type in Devices.VALUES ||
                        /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?[a-z]*$/i.test(number));
                if (!good) {
                    problems.push(['badvalue', p.name]);
                    return;
                }
                lines.push(...Devices.partLines(p.type, p.name, n, p.type === 'B' ? p.value.trim() : number,
                    Object.assign({}, Devices.VALUES[p.type], own)));
                return;
            }
            const known = Models.find(p.type, p.value);
            if (known && known.lines) {
                models[known.model] = known.lines;
                lines.push(`X${p.name} ${(known.order || Object.keys(n)).map((i) => n[i]).join(' ')} ${known.model}`);
                return;
            }
            const opamp = realOpamp(p);
            if (opamp) {
                models[opamp.name] = opamp.lines;
                lines.push(`${p.name} ${opamp.call(n)}`);
                return;
            }
            const {value, model: modelText} = split(p);
            const number = cleanNumber(value);
            const model = readModel(modelText || (MODELS[p.type] ? MODELS[p.type].preset : ''));
            if (!model) {
                problems.push(['badmodel', p.name]);
                return;
            }
            const plain = /^\d*\.?\d*(e[+-]?\d+)?[a-z]*$/i.test(number) && spiceNumber(number) > 0;
            const text = /^[\w\s().,=+-]*$/.test(p.value);
            // The resistance, capacitance or inductance can come from the model instead: from RSH with L and W, for example.
            const given = !number && (GIVEN[p.type] || []).some((k) => model[k] !== undefined);
            if (('RCL'.includes(p.type) || ['ZENER', 'NPN', 'PNP', 'OPAMP'].includes(p.type)) && !plain && !given ||
                    'VI'.includes(p.type) && !(text && p.value.trim())) {
                problems.push(['badvalue', p.name]);
                return;
            }
            if ('RCL'.includes(p.type)) {
                const own = Object.keys(model).filter((k) => OWN[p.type].includes(k));
                const rest = Object.keys(model).filter((k) => !own.includes(k));
                const pairs = (keys) => keys.map((k) => `${k}=${model[k]}`);
                const name = `${p.type}_${p.name}`;
                if (rest.length) {
                    models[name] = [`.model ${name} ${p.type}(${pairs(rest).join(' ')})`];
                }
                // After a value without a name, ngspice does not find the model of a capacitor or inductor.
                const amount = {R: 'R=', C: 'C=', L: 'INDUCTANCE='}[p.type] + number;
                lines.push([p.name, ...n, ...(rest.length ? [name, number && amount] : [number]), ...pairs(own)]
                    .filter((w) => w).join(' '));
            } else if (p.type === 'OPAMP') {
                const rail = spiceNumber(number);
                const name = modelText ? `OPAMP_${p.name}` : 'OPAMP' + String(rail).replace(/\W/g, '_');
                models[name] = opampLines(name, rail, model);
                lines.push(`${p.name} ${n.join(' ')} ${name}`);
            } else if (p.type === 'AM') {
                lines.push(`${p.name} ${n.join(' ')} 0`);
            } else if (p.type === 'V' || p.type === 'I') {
                lines.push(`${p.name} ${n.join(' ')} ${p.value}`);
            } else {
                const level = Devices.levelOf(model);
                const mos = /^[NP]MOS4?$/.test(p.type);
                // Only the simplest models know these.
                const simple = mos ? {LAMBDA: '0.01'} : {NPN: {BF: number}, PNP: {BF: number}}[p.type];
                // HFET and SOI3 do not see that PMF and PMOS are P types.
                const flag = p.type === 'PMF' && level > 4 && 'PHFET' || p.type[0] === 'P' && mos && level === 60 && 'PSOI';
                const extra = p.type === 'ZENER' ? {BV: number} : flag && {[flag]: '1'} || level === 1 && simple || {};
                // The size of a MOSFET belongs to the transistor, not to its model. So does that of the larger MESFET models.
                const sizes = mos || /^[NP]MF$/.test(p.type) && level > 1 ? ['W', 'L'].filter((k) => model[k]).map((k) => {
                    const text = ` ${k}=${model[k]}`;
                    delete model[k];
                    return text;
                }).join('') : '';
                // Without the edges of drain and source, BSIM3 gives a warning about each transistor.
                const width = spiceNumber((/ W=(\S+)/.exec(sizes) || [])[1]);
                const edge = (width * 1.2).toPrecision(3);
                const edges = mos && level === 8 && width ? ` PD=${edge} PS=${edge}` : '';
                const shared = {D: 'DSILICON', LED: 'DLED'}[p.type];
                const name = known && known.model || (shared && !modelText ? shared : `${p.type}_${p.name}`);
                models[name] = [`.model ${name} ${modelLine(p, model, extra)}`];
                const bulk = p.type === 'NMOS' || p.type === 'PMOS' ? ' ' + n[2] : '';
                // SOI3 ends ngspice without all of its six pins. Its fourth pin is the back gate, then come body and heat.
                const rest = mos && level === 60 ? ` ${n[2]} 0` : '';
                lines.push(`${p.name} ${n.join(' ')}${bulk}${rest} ${name}${sizes}${edges}`);
            }
        });
        Object.keys(models).forEach((m) => lines.push(...models[m]));
        if (/^\.ac\b/i.test(circuit.analysis) && !real.some((p) => 'VI'.includes(p.type) && /\bac\b/i.test(p.value))) {
            problems.push(['noacsource', '']);
        }
        if (/^\.dc\b/i.test(circuit.analysis)) {
            const source = circuit.analysis.split(/\s+/)[1] || '';
            if (!real.some((p) => p.name.toUpperCase() === source.toUpperCase())) {
                problems.push(['nosweepsource', source]);
            }
        }
        const commands = withCommands ? (circuit.commands || []).map((c) => c.replace(/^plot\b/i, '.plot')) : [];
        if (digital.length) {
            lines.push(...digitalLines(digital, nodes, (node) => analog.has(node), isUsed));
            // The supply of the chips. An extra line ".param vcc=3.3" changes it.
            if (!commands.some((c) => /^\.param\b.*\bvcc\s*=/i.test(c))) {
                lines.push('.param vcc=5');
            }
        }
        return {netlist: ['Circuit from drawing', ...lines, ...commands, circuit.analysis, '.end'].join('\n'), problems, nodes};
    };

    return {WIDTH, HEIGHT, TYPES, MODELS, onlyModel, readModel, boxed, realOpamp, shapeOf, split, join, spiceNumber, cleanNumber,
        pinsOf, boxOf, same, wirePath, wireDistance, chooseCorner, tidy, change, parse, serialize, freeName, netlist};
});

})(defineAs("filter_ngspice/schematic"));
(function(define) {
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Reads the results of .noise, .tf, .sens, .pz, .disto and .sp, which ngspice gives with names and types of their own.
 * No page code here.
 *
 * @module     filter_ngspice/special
 * @copyright  2026 Adriano Ruseler
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define([], function() {
    const UNITS = {v: 'V', i: 'A', r: '\u03a9', c: 'F', l: 'H'};
    const PER_HERTZ = {'voltage-density': 'V/\u221aHz', 'current-density': 'A/\u221aHz'};

    // The words of an analysis line, without the first. Null when the netlist does not have it.
    const line = (netlist, name) => {
        const m = new RegExp(`^[ \\t]*\\.${name}[ \\t]+(.+)$`, 'im').exec(netlist);
        return m ? m[1].replace(/[;$].*$/, '').trim().replace(/\s*([(,])\s*/g, '$1').replace(/\s+\)/g, ')').split(/\s+/) : null;
    };

    const kindOf = (netlist) => ['noise', 'tf', 'pz', 'disto', 'sens', 'sp'].find((name) => line(netlist, name)) || '';

    // The unit of one quantity divided by another.
    const ratio = (over, under) => {
        if (over === under) {
            return '';
        }
        return {'V/A': '\u03a9', 'A/V': 'S'}[`${over}/${under}`] || (over && under ? `${over}/${under}` : '');
    };

    // The name in v(r1) is r1.
    const bare = (name) => name.replace(/^[vi]\((.*)\)$/i, '$1');

    // What else ngspice has to calculate. The total noise is in a set of results of its own.
    const totals = (netlist) => (kindOf(netlist) === 'noise' ? ['noise2.onoise_total', 'noise2.inoise_total'] : []);

    // The products of a .disto analysis: harmonics, or with a second signal the sums and differences of the frequencies.
    const products = (netlist) => ((line(netlist, 'disto') || []).length > 4 ? ['F1 + F2', 'F1 \u2212 F2', '2 F1 \u2212 F2'] :
        ['secondharmonic', 'thirdharmonic']);

    // Each product has a set of results, and ngspice gives only the last one. The others need the names of the nodes.
    const harmonics = (netlist, data) => {
        const nodes = data.filter((d) => d.type === 'voltage' && !/[#.]|ngplot\d/.test(d.name)).map((d) => d.name);
        return products(netlist).map((title, i) => ({
            title,
            signals: nodes.map((name) => ({name, expression: `disto${i + 1}.${name}`})),
        }));
    };

    // Rows of .tf: {key or name, value, unit}. A key is a text in the person's language.
    const transfer = (netlist, data) => {
        const [output, source] = line(netlist, 'tf');
        const [over, under] = [output, source].map((name) => UNITS[name[0].toLowerCase()] || '');
        const find = (pattern) => (data.find((d) => pattern.test(d.name)) || {values: [NaN]}).values[0];
        return [
            {name: `${output}/${source}`, value: find(/transfer_function/i), unit: ratio(over, under)},
            {key: 'inputresistance', value: find(/input_impedance/i), unit: '\u03a9'},
            {key: 'outputresistance', value: find(/output_impedance/i), unit: '\u03a9'},
        ];
    };

    // Signals of .sens: the parts, and the values of their models that have an effect. Multipliers and the like are left out.
    const sensitivities = (netlist, data) => {
        const output = UNITS[line(netlist, 'sens')[0][0].toLowerCase()] || '';
        const size = (v) => (typeof v === 'object' ? Math.hypot(v.real, v.img) : Math.abs(v));
        return data.filter((d) => d.type !== 'frequency').map((d) => {
            const name = bare(d.name);
            const main = !/[:_]/.test(name);
            return {name, main, values: d.values, unit: main ? ratio(output, UNITS[name[0].toLowerCase()]) : '',
                effect: Array.from(d.values).some((v) => size(v) > 0)};
        }).filter((s) => s.main || s.effect && !/_(m|scale|d?temp|acmag|acphase)$|:tnom$/.test(s.name))
            .sort((a, b) => b.main - a.main || (a.name < b.name ? -1 : 1));
    };

    // Rows of .pz: {name, real, imag, hertz}.
    const poles = (data) => data.filter((d) => /^v\((pole|zero)\(\d+\)\)$/i.test(d.name)).map((d) => {
        const v = d.values[0];
        const [real, imag] = typeof v === 'object' ? [v.real, v.img] : [v, 0];
        return {name: bare(d.name), real, imag, hertz: Math.hypot(real, imag) / 2 / Math.PI};
    });

    return {PER_HERTZ, kindOf, totals, harmonics, transfer, sensitivities, poles};
});

})(defineAs("filter_ngspice/special"));
(function(define) {
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Writes a plot as a Vega-Lite specification, and draws that as an SVG picture.
 *
 * @module     filter_ngspice/vega
 * @copyright  2026 Adriano Ruseler
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define([], function() {
    // The versions of vendor/vega and vendor/vega-lite. Browsers keep the old files if they do not change.
    const VERSION = '6.4.5-6.5.0';
    const [WIDTH, HEIGHT] = [640, 260];
    const INK = '#444';

    // The libraries are large, so they are loaded for the first picture. They know each other as "vega", a name that belongs to
    // this plugin only in a context of its own.
    let loading = null;
    const load = (folder) => {
        loading = loading || new Promise((resolve, reject) => {
            const own = require.config({
                context: 'filter_ngspice_vega',
                baseUrl: folder,
                paths: {vega: 'vega/vega.min', 'vega-lite': 'vega-lite/vega-lite.min'},
                urlArgs: `v=${VERSION}`,
                waitSeconds: 60,
            });
            own(['vega', 'vega-lite'], (vega, lite) => resolve({vega, lite}), reject);
        }).catch((error) => {
            loading = null;
            throw error;
        });
        return loading;
    };

    // On a logarithmic axis only 10, 100, 1k... are named, or 1, 2, 5 when there are few of these, as in the plot on the page.
    const digits = ({min, max}) => (Math.log10(max / min) >= 2 ? '[1]' : '[1, 2, 5]');
    const digit = 'round(datum.value / pow(10, floor(log(datum.value) / LN10 + 1e-9)))';
    const axis = ({name, factor, log, min, max}, tickCount) => {
        const title = {title: name || null};
        if (log) {
            const labelExpr = `indexof(${digits({min, max})}, ${digit}) < 0 ? '' : format(datum.value, '~s')`;
            return Object.assign(title, {labelExpr, labelOverlap: false});
        }
        return Object.assign(title, {labelExpr: `format(datum.value / ${factor}, '.4~r')`, tickCount});
    };

    /**
     * The specification of a plot. The data have the units V, A, s...; only the texts of the axes have a prefix.
     *
     * @param {Object} plot What to draw
     * @param {String} plot.heading The name of the plot with its unit
     * @param {Object} plot.x The axis: {min, max, name, factor, log}
     * @param {Object} plot.y The same for the values
     * @param {Boolean} plot.across True when the axis is a signal and not the sweep
     * @param {Array} plot.signals [{name, colour, curves: [{xs, values, label}]}]
     * @param {String} decimal The decimal separator of the person's language
     * @returns {Object}
     */
    const spec = ({heading, x, y, across, signals}, decimal) => {
        const values = [];
        const ends = [];
        signals.forEach((signal) => signal.curves.forEach((curve) => {
            const family = curve.label ? {curve: curve.label} : {};
            Array.from(curve.values).forEach((v, i) => values.push(Object.assign(
                // The order of the points matters only where a curve can go back.
                across ? {point: i} : {}, {x: curve.xs[i], value: isFinite(v) ? v : null, signal: signal.name}, family)));
            const last = values[values.length - 1];
            const height = last && (last.value - y.min) / (y.max - y.min) * HEIGHT;
            // The name of each curve of a family stands at its end, where there is room.
            if (curve.label && last.value !== null && height >= 0 && height <= HEIGHT &&
                    !ends.some((other) => Math.abs(other.height - height) < 12)) {
                ends.push({height, value: last.value, signal: signal.name, curve: curve.label});
            }
        }));
        const colour = {field: 'signal', type: 'nominal', title: null, scale: {
            domain: signals.map((s) => s.name), range: signals.map((s) => s.colour)}};
        const vertical = {field: 'value', type: 'quantitative', scale: {domain: [y.min, y.max], nice: false, zero: false},
            axis: axis(y, 6)};
        const horizontal = {field: 'x', type: 'quantitative', scale: Object.assign({domain: [x.min, x.max], nice: false},
            x.log ? {type: 'log'} : {zero: false}), axis: axis(x, 10)};
        const legend = {orient: 'bottom', symbolType: 'stroke', labelLimit: 0};
        const line = {mark: {type: 'line', clip: true, strokeWidth: 2}, encoding: Object.assign(
            {x: horizontal, y: vertical, color: Object.assign({legend}, colour)},
            ends.length ? {detail: {field: 'curve', type: 'nominal'}} : {},
            across ? {order: {field: 'point', type: 'quantitative'}} : {})};
        const names = {
            data: {values: ends.map((end) => ({value: end.value, signal: end.signal, curve: end.curve}))},
            mark: {type: 'text', align: 'left', baseline: 'middle', dx: 6, fontSize: 12},
            encoding: {x: {value: 'width'}, y: vertical, text: {field: 'curve', type: 'nominal'}, color: colour},
        };
        return Object.assign({
            $schema: 'https://vega.github.io/schema/vega-lite/v6.json',
            title: {text: heading, anchor: 'start', fontWeight: 'normal', fontSize: 13},
            width: WIDTH,
            height: HEIGHT,
            background: 'white',
            data: {values},
        }, ends.length ? {layer: [line, names]} : line, {
            config: Object.assign({
                font: 'sans-serif',
                axis: {gridColor: '#e2e5e9', labelColor: INK, titleColor: INK, titleFontWeight: 'normal', labelFontSize: 12,
                    titleFontSize: 12},
                legend: {labelFontSize: 12},
                view: {stroke: '#e2e5e9'},
            }, decimal === ',' ? {locale: {number: {decimal: ',', thousands: '.', grouping: [3], currency: ['', '']}}} : {}),
        });
    };

    // The text of a file, with one line for each point.
    const write = (content) => {
        const {values} = content.data;
        const text = JSON.stringify(Object.assign({}, content, {data: {values: []}}), null, 2);
        const lines = values.map((v) => `      ${JSON.stringify(v)}`).join(',\n');
        return text.replace('"values": []', () => `"values": [\n${lines}\n    ]`) + '\n';
    };

    // The picture. libraries is what load() gave.
    const svg = async({vega, lite}, content) => {
        const quiet = {warn: () => quiet, info: () => quiet, debug: () => quiet, error: () => quiet, level: () => quiet};
        const view = new vega.View(vega.parse(lite.compile(content, {logger: quiet}).spec), {renderer: 'none'});
        try {
            return await view.toSVG();
        } finally {
            view.finalize();
        }
    };

    // A name for the file from the name of the plot, in letters that every system takes.
    const fileName = (title) => {
        const word = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '').slice(0, 40).replace(/-$/, '');
        return `ngspice-${word || 'plot'}`;
    };

    return {load, spec, write, svg, fileName};
});

})(defineAs("filter_ngspice/vega"));
(function(define) {
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Editable ngspice circuits.
 *
 * @module     filter_ngspice/viewer
 * @copyright  2026 Adriano Ruseler
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define(['core/str', 'filter_ngspice/schematic', 'filter_ngspice/editor', 'filter_ngspice/plots',
    'filter_ngspice/chart', 'filter_ngspice/numbers', 'filter_ngspice/datagrid', 'filter_ngspice/csv',
    'filter_ngspice/log', 'filter_ngspice/special', 'filter_ngspice/highlight', 'filter_ngspice/logic'],
function(Str, Schematic, Editor, Plots, Chart, Numbers, DataGrid, Csv, Log, Special, Highlight, Logic) {
    const withUnit = Numbers.withUnit;
    const spiceNumber = Schematic.spiceNumber;
    const TIMEOUT = 30000;
    const COLOURS = ['#0f6cbf', '#c2410c', '#15803d', '#7e22ce', '#b91c1c', '#0e7490'];
    const STRINGS = [
        'acamplitude', 'amplitude', 'analysis', 'axisfrequency', 'axistime', 'badmodel', 'badname', 'badplot',
        'badvalue', 'block', 'blockaswitch', 'blockcapacitoric', 'blockclimit', 'blockcmeter', 'blockcore',
        'blockcpline', 'blockcpmlin', 'blockd_and', 'blockd_buffer', 'blockd_dff', 'blockd_dlatch', 'blockd_dt',
        'blockd_fdiv', 'blockd_genlut', 'blockd_inverter', 'blockd_jkff', 'blockd_lut', 'blockd_nand', 'blockd_nor',
        'blockd_open_c', 'blockd_open_e', 'blockd_or', 'blockd_osc', 'blockd_pulldown', 'blockd_pullup', 'blockd_pwm',
        'blockd_ram', 'blockd_srff', 'blockd_srlatch', 'blockd_tff', 'blockd_to_real', 'blockd_tristate', 'blockd_xnor',
        'blockd_xor', 'blockdelay', 'blockdivide', 'blockgain', 'blockhyst', 'blockilimit', 'blockinductoric',
        'blockint', 'blocklcouple', 'blocklimit', 'blocklmeter', 'blockmemristor', 'blockmlin', 'blockmsopen',
        'blockmult', 'blockmulti_input_pwl', 'blockoneshot', 'blockota', 'blockpotentiometer', 'blockpswitch',
        'blockpwl', 'blockreal_delay', 'blockreal_gain', 'blockreal_to_v', 'blocks_xfer', 'blocksanalog',
        'blocksdevices', 'blocksdigital', 'blockseegen', 'blocksidiode', 'blocksine', 'blockslew', 'blockslines',
        'blocksquare', 'blocksummer', 'blocktline', 'blocktriangle', 'blockxfer', 'blockzener', 'board', 'chip',
        'commandanalysis', 'commanddot', 'commandforbidden', 'commands', 'commandsungraded', 'copied', 'copy',
        'copyfailed', 'copynetlist', 'copypagecode', 'current', 'cut', 'delete', 'details', 'downloadcircuit', 'downloadcsv',
        'downloadfailed', 'downloadlog', 'downloadsvg', 'downloadvega', 'edit', 'exitfullscreen', 'fewerparts', 'formula',
        'frequency', 'from', 'fromfrequency', 'defaultvalue', 'example', 'modelparameters', 'parameter',
        'opampcustom', 'opampsupply', 'realfast', 'realrectifier', 'realschottky',
        'realswitching', 'realtransistors', 'realtvs', 'parametersearch', 'parametersenglish', 'parametersfailed', 'fullscreen',
        'gain', 'gainratio', 'gate', 'givenpart', 'gridhint', 'help', 'hidelog', 'hidepoints', 'high',
        'hint', 'hintempty', 'hintplace', 'hintsim', 'hintwire', 'imaginarypart', 'inputnoise', 'inputresistance', 'kindac',
        'kindacsweep', 'kindcustom', 'kinddc', 'kinddcsweep', 'kindop', 'kindpulse', 'kindsine', 'kindtran', 'level',
        'low', 'measurements', 'mirror', 'model', 'modelexample', 'modeltype', 'moreparts', 'moveview', 'netlist',
        'noacsource', 'nodata', 'nodename', 'nodistortion', 'noground', 'noparts', 'nopoles', 'nosweepsource',
        'nothingtopaste', 'offset', 'ontime', 'openpin', 'optionalpins', 'outputnoise', 'outputresistance', 'partam',
        'partb', 'partc', 'partcpl', 'partcsw', 'partd', 'parte', 'partf', 'partg', 'partgnd', 'parth', 'parti',
        'partic', 'partk', 'partl', 'partlabel', 'partled', 'partltra', 'partname', 'partnjf', 'partnmf', 'partnmos',
        'partnmos4', 'partnpn', 'partnvdmos', 'parttimer', 'partopamp', 'partpjf', 'partpmf', 'partpmos', 'partpmos4', 'partpnp',
        'partpvdmos', 'partr', 'parts', 'partsw', 'partt', 'parttxl', 'parturc', 'partv', 'partxs', 'partzener',
        'partpwm', 'paste', 'pasteskipped', 'period', 'pins', 'plotfailed', 'realpart', 'redo', 'reset', 'rotate', 'run',
        'running', 'secondharmonic', 'select', 'selectedcount', 'sensitivity', 'shape', 'showlog', 'showpoints',
        'signal', 'source', 'sparameters', 'spicetext', 'startempty', 'step', 'stoptime', 'supply', 'thirdharmonic',
        'timeout', 'to', 'tofrequency', 'totalnoise', 'transconductance', 'transresistance', 'undo', 'unit', 'value',
        'voltage', 'wire', 'zenervoltage', 'zoom', 'zoomfit', 'zoomin', 'zoomout', 'zoomwhole',
    ];
    // Raise this when vendor/worker.js changes: browsers keep the old file otherwise.
    const WORKER_VERSION = 11;
    let workerUrl = '';
    let worker = null;
    let chain = Promise.resolve();

    // One circuit at a time: they share one engine. The worker is dropped after a timeout or crash.
    const simulate = (netlist, expressions) => {
        const run = () => new Promise((resolve, reject) => {
            worker = worker || new Worker(`${workerUrl}?v=${WORKER_VERSION}`, {type: 'module'});
            const drop = (reason) => {
                clearTimeout(timer);
                worker.terminate();
                worker = null;
                reject(reason);
            };
            const timer = setTimeout(() => drop('timeout'), TIMEOUT);
            worker.onmessage = (e) => {
                clearTimeout(timer);
                if (e.data.restart) {
                    worker.terminate();
                    worker = null;
                }
                resolve(e.data);
            };
            worker.onerror = (e) => drop(e.message || 'worker error');
            worker.postMessage({netlist, expressions});
        });
        const result = chain.then(run);
        chain = result.catch(() => null);
        return result;
    };

    const el = (tag, className, text) => {
        const node = document.createElement(tag);
        node.className = className || '';
        if (text !== undefined) {
            node.textContent = text;
        }
        return node;
    };

    const sourceUnit = (name) => ({v: 'V', i: 'A', r: '\u03a9', t: '\u00b0C'}[name[0].toLowerCase()] || '');

    // Reads the .dc line: the swept source and, in a nested sweep, the second source and its values.
    const readSweep = (netlist) => {
        const words = (/^[ \t]*\.dc[ \t]+(.+)$/im.exec(netlist) || ['', ''])[1].replace(/[;$].*$/, '').trim().split(/\s+/);
        if (words.length < 4) {
            return null;
        }
        return {name: words[0], outer: words.length >= 8 ? words[4] : '', start: spiceNumber(words[5]),
            step: spiceNumber(words[7])};
    };

    // Empties the results of the last run.
    const clear = (out) => {
        DataGrid.clear(out);
        Chart.clear(out);
    };

    const vendorFolder = () => workerUrl.replace(/\/[^/]*$/, '');
    const gridFolder = () => `${vendorFolder()}/tabulator`;

    const csvButton = (columns, texts) => {
        const button = el('button', 'btn btn-secondary btn-sm mb-2', texts.downloadcsv);
        button.type = 'button';
        button.addEventListener('click', () => Csv.download(Csv.write(columns, texts.decsep, texts.listsep), 'ngspice-data.csv'));
        return button;
    };

    // A button that shows the numbers behind the plots. The choice is kept in view for the next run.
    const pointsButton = async(out, columns, view, texts) => {
        const button = el('button', 'btn btn-secondary btn-sm me-2 mr-2 mb-2');
        button.type = 'button';
        const place = el('div');
        // A screen reader would read the whole table again after each change of page.
        place.setAttribute('aria-live', 'off');
        const update = async() => {
            button.textContent = view.points ? texts.hidepoints : texts.showpoints;
            button.setAttribute('aria-expanded', String(view.points));
            place.hidden = !view.points;
            if (view.points && !place.firstChild) {
                await DataGrid.draw(gridFolder(), place, columns, texts);
            }
        };
        button.addEventListener('click', () => {
            view.points = !view.points;
            return update();
        });
        out.append(button, csvButton(columns, texts), place);
        await update();
    };

    // A complex value is shown by its size, but one without an imaginary part keeps its sign.
    const single = (v) => (typeof v === 'object' ? v.img && Math.hypot(v.real, v.img) || v.real : v);

    // A small table of results: measurements or the total noise. rows: [{name, value, unit, details}].
    const showSummary = async(out, title, rows, texts) => {
        const columns = [{name: title, values: rows.map((r) => r.name), show: (v) => v},
            {name: texts.value, values: rows.map((r) => r.value), show: (v, row) => withUnit(v, rows[row].unit)}];
        if (rows.some((r) => r.details)) {
            columns.push({name: texts.details, values: rows.map((r) => r.details), show: (v) => v});
        }
        const place = el('div', 'mb-3');
        place.style.maxWidth = columns.length > 2 ? '640px' : '420px';
        out.append(place);
        await DataGrid.draw(gridFolder(), place, columns, texts, true);
    };

    // Results of one point, as a table: an operating point, .tf, .sens or .pz. items: the results of plot commands.
    const showValues = async(out, kind, result, netlist, items, texts) => {
        const extra = items.filter((item) => item.data)
            .map((item) => ({name: item.name, value: single(item.data.values[0]), unit: Plots.unitOf(item.name)}));
        const units = {voltage: 'V', current: 'A'};
        // The program ngspice writes 1e20 for a resistance without end.
        const show = (v, unit) => (v >= 1e19 ? '\u221e' : withUnit(v, unit));
        const place = el('div');
        out.append(place);
        let columns = [];
        if (kind === 'pz') {
            const rows = Special.poles(result.data)
                .concat(extra.map((e) => ({name: e.name, real: e.value, imag: null, hertz: null})));
            if (!rows.length) {
                place.append(el('p', 'alert alert-info', texts.nopoles));
                return;
            }
            place.style.maxWidth = '640px';
            const column = (key, name, unit) => ({name: `${name} (${unit})`, values: rows.map((r) => r[key]),
                show: (v) => (v === null ? '' : withUnit(v, ''))});
            columns = [{name: texts.signal, values: rows.map((r) => r.name), show: (v) => v},
                column('real', texts.realpart, 'rad/s'), column('imag', texts.imaginarypart, 'rad/s'),
                column('hertz', texts.axisfrequency, 'Hz')];
        } else {
            let rows = result.data.map((d) => ({name: d.name, value: single(d.values[0]), unit: units[d.type] || ''}));
            if (kind === 'tf') {
                rows = Special.transfer(netlist, result.data).map((r) => Object.assign(r, {name: r.name || texts[r.key]}));
            } else if (kind === 'sens') {
                rows = Special.sensitivities(netlist, result.data).map((s) => ({name: s.name, value: s.values[0], unit: s.unit}));
            }
            rows = rows.concat(extra);
            place.style.maxWidth = '420px';
            // The rows hold numbers, so that sorting puts 5 mV before 1 V.
            columns = [{name: texts.signal, values: rows.map((r) => r.name), show: (v) => v},
                {name: kind === 'sens' ? texts.sensitivity : texts.value, values: rows.map((r) => r.value),
                    show: (v, row) => show(v, rows[row].unit)},
                {name: texts.unit, values: rows.map((r) => r.unit)}];
        }
        await DataGrid.draw(gridFolder(), place, columns.filter((c) => c.show), texts);
        const download = csvButton(columns, texts);
        download.classList.add('mt-2');
        out.append(download);
    };

    const show = async(out, raw, netlist, view, texts, plots) => {
        const hidden = view.hidden;
        // The results of plot commands, in the order of their expressions.
        const custom = {};
        raw.data.forEach((d) => {
            const m = /ngplot(\d+)/.exec(d.name);
            if (m) {
                custom[m[1]] = d;
            }
        });
        let next = 0;
        const wanted = plots.map((p) => Object.assign({}, p, {items: p.expressions.map((name) => ({name, data: custom[next++]})),
            across: p.vs ? {name: p.vs, data: custom[next++]} : null}));
        // Nodes inside a model or subcircuit are not part of the circuit the student sees.
        const result = Object.assign({}, raw, {data: raw.data.filter((d) => !/[#.]|ngplot\d/.test(d.name))});
        const units = {voltage: 'V', current: 'A'};
        const kind = Special.kindOf(netlist);
        if (result.numPoints === 1) {
            // The names of .tf have a # too, such as v1#input_impedance.
            await showValues(out, kind, kind === 'tf' ? raw : result, netlist, [].concat(...wanted.map((p) => p.items)), texts);
            return;
        }
        const ChartJs = await Chart.load();
        const saving = {folder: vendorFolder(), texts};
        const complex = result.dataType === 'complex';
        const first = result.data[0];
        const xs = Array.from(first.values).map((v) => (complex ? v.real : v));
        const x = {name: {time: texts.axistime, frequency: texts.axisfrequency}[first.type] || first.name,
            unit: {time: 's', frequency: 'Hz'}[first.type] || '', log: first.type === 'frequency' && xs[0] > 0};
        const sweep = /sweep/i.test(first.name) ? readSweep(netlist) : null;
        const starts = [0];
        if (sweep) {
            x.name = sweep.name;
            x.unit = sourceUnit(sweep.name);
            if (sweep.outer) {
                // The inner sweep starts again for each value of the second source.
                for (let i = 1; i < xs.length; i++) {
                    if (Math.abs(xs[i] - xs[0]) < Math.abs(xs[1] - xs[0]) * 1e-3) {
                        starts.push(i);
                    }
                }
            }
        }
        const cut = (list) => starts.map((from, i) => list.slice(from, starts[i + 1]));
        const parts = cut(xs);
        const toSignal = (name, values, n, across) => {
            const colour = COLOURS[n % COLOURS.length];
            let curves = cut(values).map((part, i) => ({xs: (across || parts)[i], values: part, colour,
                label: starts.length > 1 ?
                    `${sweep.outer}=${withUnit(sweep.start + i * sweep.step, sourceUnit(sweep.outer))}` : ''}));
            // A signal that the second source does not change is one curve without a label.
            if (!across && curves.every((c) => c.values.every((v, i) => Math.abs(v - curves[0].values[i]) <= 1e-9 * Math.abs(v)))) {
                curves = [Object.assign(curves[0], {label: ''})];
            }
            return {name, colour, curves};
        };
        // The columns of the table with data points: the axis, the second source of a nested sweep, and all that is plotted.
        const columns = [];
        const addColumn = (name, values, unit) => {
            if (!columns.some((c) => c.name === name)) {
                columns.push({name, unit, values: values.map((v) => (isFinite(v) ? v : null)),
                    show: (v) => (v === null ? '\u2013' : Numbers.full(v, unit, 6))});
            }
        };
        addColumn(x.name, xs, x.unit);
        if (starts.length > 1) {
            let turn = -1;
            addColumn(sweep.outer, xs.map((v, i) => {
                turn += starts[turn + 1] === i ? 1 : 0;
                return sweep.start + turn * sweep.step;
            }), sourceUnit(sweep.outer));
        }
        const decibels = (values) => Array.from(values).map((v) => (complex ? 20 * Math.log10(Math.hypot(v.real, v.img)) : v));
        // One plot. Complex results are in dB. The names in the table are the ones that plot commands understand.
        const drawGroup = (title, unit, found) => {
            const signals = found.map((d, n) => {
                const values = decibels(d.values);
                const name = d.full || d.name;
                addColumn(complex ? `${name} (dB)` : name, values, complex ? 'dB' : unit);
                return Object.assign(toSignal(d.name, values, n), {key: name});
            });
            if (signals.length) {
                Chart.draw(ChartJs, out, {title, unit: complex ? 'dB' : unit, x, signals}, hidden, saving);
            }
        };
        const others = result.data.slice(1);
        if (kind === 'noise') {
            await showTotals(out, raw.totals, others, texts);
            ['onoise_spectrum', 'inoise_spectrum'].forEach((name) => {
                const found = others.filter((d) => d.name === name);
                drawGroup(name[0] === 'o' ? texts.outputnoise : texts.inputnoise,
                    found[0] ? Special.PER_HERTZ[found[0].type] : '', found);
            });
        } else if (kind === 'disto' && raw.harmonics) {
            raw.harmonics.forEach((h) => drawGroup(texts[h.title] || h.title, '', h.signals));
            if (raw.harmonics.every((h) => !h.signals.length)) {
                out.append(el('p', 'alert alert-info', texts.nodistortion));
            }
        } else if (kind === 'sens') {
            drawGroup(texts.sensitivity, '', Special.sensitivities(netlist, others).filter((s) => s.main && s.effect));
        } else {
            drawGroup(texts.sparameters, '', others.filter((d) => d.type === 's-param'));
            ['voltage', 'current'].forEach((type) => drawGroup(texts[type], units[type], others.filter((d) => d.type === type)));
        }

        // Then the plots of plot commands. Complex results, such as v(out) in a frequency sweep, are shown by their size.
        const numbers = (item) => {
            const values = Array.from(item.data.values);
            if (complex) {
                return values.every((v) => !v.img) ? values.map((v) => v.real) : values.map((v) => Math.hypot(v.real, v.img));
            }
            // The function mean() and its like give one value, which ngspice fills up with zeros.
            const single = /\b(mean|avg|vecmax|vecmin|maximum|minimum|length)\s*\(/i.test(item.name) &&
                values.slice(1).every((v) => v === 0);
            return single ? values.map(() => values[0]) : values;
        };
        wanted.forEach((p, number) => {
            const missing = p.items.concat(p.across || []).filter((item) => !item.data).map((item) => item.name);
            if (missing.length) {
                out.append(el('p', 'alert alert-warning', texts.plotfailed.replace('%', () => missing.join(', '))));
            }
            const items = p.items.filter((item) => item.data);
            if (!items.length || p.across && !p.across.data) {
                return;
            }
            const across = p.across ? cut(numbers(p.across)) : null;
            const signals = items.map((item, n) => Object.assign(toSignal(item.name, numbers(item), n, across),
                {key: `${number}:${item.name}`}));
            const found = items.map((item) => Plots.unitOf(item.name));
            (p.across ? [p.across] : []).concat(items)
                .forEach((item) => addColumn(item.name, numbers(item), Plots.unitOf(item.name)));
            const axis = Object.assign({}, x, across ? {name: p.vs, unit: Plots.unitOf(p.vs), log: false} : {});
            axis.name = p.xlabel || axis.name;
            const limit = (values) => {
                const [a, b] = (values || []).map(Schematic.spiceNumber);
                return a < b ? [a, b] : null;
            };
            const [horizontal, vertical] = [limit(p.xlimit), limit(p.ylimit)];
            axis.limit = horizontal && axis.log ? horizontal.map((v) => Math.max(v, xs[0])) : horizontal;
            axis.ylimit = vertical;
            const title = p.title || p.ylabel || items.map((item) => item.name).join(', ');
            Chart.draw(ChartJs, out, {
                title: title.length > 70 ? `${title.slice(0, 69)}\u2026` : title,
                unit: found.every((u) => u === found[0]) ? found[0] : '',
                x: axis,
                across: Boolean(across),
                signals,
            }, hidden, saving);
        });
        await pointsButton(out, columns, view, texts);
    };

    // The results of .meas lines, which ngspice prints as "name = value at= value".
    const showMeasurements = async(out, info, texts) => {
        const start = info.search(/^\s*Measurements for/m);
        const found = start < 0 ? [] : info.slice(start).split('\n')
            .map((line) => /^(\w[\w.#]*)\s+=\s+([+-]?[\d.]+(?:e[+-]?\d+)?)(.*)$/i.exec(line.trim())).filter((m) => m);
        if (!found.length) {
            return;
        }
        const rows = found.map((m) => ({
            name: m[1],
            value: Number(m[2]),
            unit: '',
            details: m[3].trim().replace(/[=]\s*/g, ' = ').replace(/[+-]?\d[\d.]*(?:e[+-]?\d+)?/gi, (v) => withUnit(Number(v), '')),
        }));
        await showSummary(out, texts.measurements, rows, texts);
    };

    // The noise over the whole range of frequencies.
    const showTotals = async(out, totals, data, texts) => {
        const input = data.some((d) => d.type === 'current-density') ? 'A' : 'V';
        const rows = (totals || []).map((value, i) => (
            {name: i ? texts.inputnoise : texts.outputnoise, value, unit: i ? input : 'V', details: ''}));
        if (rows.length) {
            await showSummary(out, texts.totalnoise, rows, texts);
        }
    };

    // Runs a netlist. Some analyses have results that ngspice gives only when they are asked for by name.
    const simulateAll = async(netlist, wanted) => {
        const values = (answer, i) => (answer.result.data.find((d) => new RegExp(`ngplot${i}\\b`).test(d.name)) || {}).values;
        const totals = Special.totals(netlist);
        let answer = await simulate(netlist, wanted.concat(totals));
        if (!answer.result || !answer.result.numPoints) {
            return answer;
        }
        const found = totals.map((name, i) => values(answer, wanted.length + i)).filter((v) => v).map((v) => v[0]);
        if (Special.kindOf(netlist) === 'disto') {
            const harmonics = Special.harmonics(netlist, answer.result.data);
            const signals = [].concat(...harmonics.map((h) => h.signals));
            const second = await simulate(netlist, wanted.concat(signals.map((s) => s.expression)));
            if (second.result && second.result.numPoints) {
                answer = second;
                signals.forEach((s, i) => Object.assign(s, {full: s.expression, values: values(answer, wanted.length + i)}));
                harmonics.forEach((h) => {
                    // The nodes of a supply have no distortion.
                    h.signals = h.signals.filter((s) => s.values && s.values.some((v) => single(v)));
                });
                answer.result.harmonics = harmonics;
            }
        }
        answer.result.totals = found;
        return answer;
    };

    // The Run button. source() gives the netlist, or throws an Error with a text for the student.
    const runner = (out, texts, source) => {
        // What the person chose to see, kept between runs.
        const view = {hidden: new Set(), points: false, log: false};
        const run = el('button', 'btn btn-primary btn-sm me-2 mr-2', texts.run);
        run.type = 'button';
        out.setAttribute('aria-live', 'polite');
        run.addEventListener('click', async() => {
            run.disabled = true;
            clear(out);
            out.append(el('p', 'text-muted', texts.running));
            try {
                const {netlist, plots, wrong} = Plots.read(Logic.complete(source().trim() + '\n'));
                if (wrong.length) {
                    throw new Error(wrong.map((line) => texts.badplot.replace('%', () => line)).join('\n'));
                }
                const answer = await simulateAll(netlist, [].concat(...plots.map((p) => p.expressions.concat(p.vs || []))));
                clear(out);
                const messages = answer.messages.filter((m) => !/ngplot\d/.test(m));
                if (messages.length) {
                    out.append(el('pre', 'alert alert-warning', messages.join('\n')));
                }
                if (answer.result && answer.result.numPoints) {
                    await showMeasurements(out, answer.info || '', texts);
                    await show(out, answer.result, netlist, view, texts, plots);
                } else {
                    out.append(el('p', 'alert alert-danger', texts.nodata));
                }
                if (answer.info) {
                    Log.draw(out, Log.tidy(answer.info, answer.version), view, texts);
                }
            } catch (reason) {
                const text = reason === 'timeout' ? texts.timeout : reason.message || String(reason);
                const box = el('p', 'alert alert-danger', text);
                box.style.whiteSpace = 'pre-line';
                clear(out);
                out.append(box);
            }
            run.disabled = false;
        });
        return run;
    };

    const resetButton = (texts, action) => {
        const reset = el('button', 'btn btn-secondary btn-sm', texts.reset);
        reset.type = 'button';
        reset.addEventListener('click', action);
        return reset;
    };

    // Copies a text and says so on the button for a moment.
    const copyButton = (title, texts, source) => {
        const copy = el('button', 'btn btn-secondary btn-sm ms-2 ml-2', title);
        copy.type = 'button';
        copy.addEventListener('click', async() => {
            const done = await Editor.copyText(source(), copy.parentNode);
            copy.textContent = done ? texts.copied : texts.copyfailed;
            setTimeout(() => {
                copy.textContent = title;
            }, 1800);
        });
        return copy;
    };

    // Shows a box on the whole screen. Where the browser does not allow that (iPhone, some frames) it fills the window.
    const fullScreenButton = (box, board, texts) => {
        const button = el('button', 'btn btn-secondary btn-sm', texts.fullscreen);
        button.type = 'button';
        let fills = false;
        const update = () => {
            const on = fills || document.fullscreenElement === box;
            button.textContent = on ? texts.exitfullscreen : texts.fullscreen;
            Object.assign(box.style, {background: on ? '#fff' : '', overflow: on ? 'auto' : '', margin: on ? '0' : ''});
            Object.assign(box.style, fills ? {position: 'fixed', inset: '0', zIndex: 10000} :
                {position: '', inset: '', zIndex: ''});
            document.body.style.overflow = fills ? 'hidden' : '';
            // Leaves room for the parts above and the fields below.
            Object.assign(board.style, {height: on ? 'calc(100vh - 400px)' : '', minHeight: on ? '280px' : ''});
        };
        button.addEventListener('click', async() => {
            if (document.fullscreenElement === box) {
                await document.exitFullscreen();
            } else if (fills) {
                fills = false;
            } else {
                try {
                    await box.requestFullscreen();
                } catch (e) {
                    fills = true;
                }
            }
            update();
        });
        document.addEventListener('fullscreenchange', update);
        return button;
    };

    const build = (pre, texts) => {
        const original = pre.innerText.replace(/\u00a0/g, ' ').trim();
        const box = el('div', 'filter-ngspice border rounded p-2 mb-3');
        const area = el('textarea', 'form-control');
        area.rows = original.split('\n').length + 1;
        area.spellcheck = false;
        area.setAttribute('aria-label', texts.netlist);
        area.value = original;
        const code = Highlight.attach(area);
        const out = el('div', 'mt-2');
        box.append(code.root, runner(out, texts, () => area.value), resetButton(texts, () => {
            area.value = original;
            code.update();
            clear(out);
        }), copyButton(texts.copynetlist, texts, () => area.value), out);
        pre.replaceWith(box);
    };

    // The student's own copy of a drawing, in this browser only.
    const store = (index, original) => {
        let hash = 0;
        for (let i = 0; i < original.length; i++) {
            hash = (hash * 31 + original.charCodeAt(i)) | 0; // eslint-disable-line no-bitwise
        }
        const user = window.M && window.M.cfg && window.M.cfg.userId || 0;
        const key = `filter_ngspice:${user}:${location.pathname}${location.search}:${index}:${hash}`;
        return {
            read: () => {
                try {
                    return localStorage.getItem(key) || '';
                } catch (e) {
                    return '';
                }
            },
            write: (text) => {
                try {
                    if (text === Schematic.serialize(Schematic.parse(original))) {
                        localStorage.removeItem(key);
                    } else {
                        localStorage.setItem(key, text);
                    }
                } catch (e) {
                    // Private windows can refuse storage: the drawing then lasts as long as the page.
                }
            },
        };
    };

    /**
     * Puts a drawing board in place of an element.
     *
     * @param {Element} element The element to replace
     * @param {Object} texts Language strings
     * @param {Object} options {original, saved, onChange, readonly, lock, allowed, norun, fixed, code: the class for the code
     *     for a page, which can be copied only then,
     *     share: copy and paste also between pages}
     */
    const mount = (element, texts, options) => {
        const box = el('div', 'filter-ngspice filter-ngspice-draw border rounded p-2 mb-3');
        const out = el('div', 'mt-2');
        const editor = Editor.create(options.original, options.saved, texts, (text, first) => {
            if (!first && options.onChange) {
                options.onChange(text);
            }
        }, Object.assign({folder: vendorFolder()}, options));
        box.append(editor.root);
        if (!options.norun) {
            box.append(runner(out, texts, () => {
                const {netlist, problems} = Schematic.netlist(editor.circuit(), true);
                const wrong = problems.map(([key, name]) => texts[key].replace('%', name)).concat(editor.commandProblems());
                if (wrong.length) {
                    throw new Error(wrong.join('\n'));
                }
                return netlist;
            }));
        }
        if (!options.readonly) {
            box.append(resetButton(texts, () => {
                editor.reset();
                clear(out);
            }));
        }
        if (!options.readonly) {
            box.append(copyButton(texts.copynetlist, texts, () => Schematic.netlist(editor.circuit(), true).netlist));
        }
        if (options.code) {
            box.append(copyButton(texts.copypagecode, texts, () =>
                `<pre class="${options.code}">${editor.text().replace(/&/g, '&amp;').replace(/</g, '&lt;')}</pre>`));
        }
        editor.pictureButton.classList.add(...(options.readonly ? ['mt-2'] : ['ms-2', 'ml-2']));
        box.append(editor.pictureButton);
        const full = fullScreenButton(box, editor.board, texts);
        if (options.readonly) {
            full.classList.add('mt-2');
            box.append(full);
        } else {
            editor.palette.append(full);
        }
        box.append(out);
        element.replaceWith(box);
    };

    let loading = null;
    const loadTexts = () => {
        loading = loading || Str.get_strings(STRINGS.map((key) => ({key, component: 'filter_ngspice'})).concat(
            {key: 'decsep', component: 'langconfig'}, {key: 'listsep', component: 'langconfig'})).then((values) => {
            Numbers.setDecimal(values[STRINGS.length]);
            const texts = {decsep: values[STRINGS.length], listsep: values[STRINGS.length + 1]};
            STRINGS.forEach((key, i) => {
                texts[key] = values[i];
            });
            return texts;
        });
        return loading;
    };

    return {
        init: async(url) => {
            workerUrl = url;
            const texts = await loadTexts();
            const board = (pre, key, options) => {
                const original = pre.innerText.replace(/\u00a0/g, ' ').trim();
                const own = store(key, original);
                mount(pre, texts, Object.assign({original, saved: own.read(), onChange: own.write, page: true}, options));
            };
            document.querySelectorAll('pre.ngspice-draw').forEach((pre, i) => board(pre, i,
                {code: pre.dataset.ngspiceCode ? 'ngspice-draw' : '', share: true}));
            // The server marks the boards by what this person can do: see text_filter.php.
            document.querySelectorAll('pre.ngspice-sim').forEach((pre, i) => (pre.dataset.ngspiceEdit ?
                board(pre, `sim${i}`, {code: pre.dataset.ngspiceCode ? 'ngspice-sim' : '', share: true}) :
                board(pre, `values${i}`, {fixed: true})));
            document.querySelectorAll('pre.ngspice-netlist').forEach((pre) => build(pre, texts));
        },
        // For other plugins, such as qtype_ngspice.
        mount: async(element, url, options) => {
            workerUrl = url;
            mount(element, await loadTexts(), options);
        },
    };
});

})(defineAs("filter_ngspice/viewer"));
window.filterNgspice = {init: () => load("filter_ngspice/viewer").init(base + "worker.js")};
})();
