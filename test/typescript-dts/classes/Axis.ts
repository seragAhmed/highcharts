import * as Highcharts from 'highcharts';

test_Axis_defaultLabelFormatter();
test_Axis_getExtremes();
test_Axis_plotBandsAndLines();

function test_Axis_defaultLabelFormatter() {
    const chart = new Highcharts.Chart({}),
        axis = new Highcharts.Axis(chart, {}),
        tick = new Highcharts.Tick(axis, 1),
        ctx1: Highcharts.AxisLabelsFormatterContextObject = {
            axis,
            chart,
            dateTimeLabelFormat: '%d',
            isFirst: !!tick.isFirst,
            isLast: !!tick.isLast,
            pos: tick.pos,
            tick,
            value: 0
        },
        ctx2: Highcharts.AxisLabelsFormatterContextObject = {
            axis,
            chart,
            isFirst: !!tick.isFirst,
            isLast: !!tick.isFirst,
            pos: tick.pos,
            text: '',
            tick,
            value: 0
        };

    axis.defaultLabelFormatter.call(ctx1, ctx1);
    axis.defaultLabelFormatter.call(ctx2, ctx2);
}
function test_Axis_plotBandsAndLines() {
    const chart = new Highcharts.Chart({}),
        axis = new Highcharts.Axis(chart, {}),
        band: (Highcharts.PlotLineOrBand|undefined) = axis.addPlotBand({
            from: 0,
            id: 'band',
            to: 1
        }),
        line: (Highcharts.PlotLineOrBand|undefined) = axis.addPlotLine({
            id: 'line',
            value: 0
        });

    axis.removePlotBand('band');
    axis.removePlotLine('line');
}

/**
 * Tests that the extremes of `Axis.getExtremes()` can be undefined, as they are
 * when the axis has no data. #25697
 */
function test_Axis_getExtremes() {
    const chart = new Highcharts.Chart({}),
        axis = new Highcharts.Axis(chart, {}),
        extremes: Highcharts.ExtremesObject = axis.getExtremes(),
        dataMin: (number|undefined) = extremes.dataMin,
        dataMax: (number|undefined) = extremes.dataMax,
        min: (number|undefined) = extremes.min,
        max: (number|undefined) = extremes.max;

    // @ts-expect-error: `dataMin` is undefined when the axis has no data
    const notDataMin: number = extremes.dataMin;
    // @ts-expect-error: `dataMax` is undefined when the axis has no data
    const notDataMax: number = extremes.dataMax;
    // @ts-expect-error: `min` is undefined when the axis has no data
    const notMin: number = extremes.min;
    // @ts-expect-error: `max` is undefined when the axis has no data
    const notMax: number = extremes.max;
}
