function addOnloaddatatoJSP() {
    const merchantLogo = window.jspData.merchantLogo;
    const dynamicCss = window.jspData.dynamicCss;

    let dataMap = {};

    // Apply dynamic CSS
    if (dynamicCss) {
        dataMap = JSON.parse(dynamicCss);
        applyDynamicCss(dataMap, merchantLogo);
    }

    // Hide sections on load
    $('#bankDeatils').hide();
    $('#confirmDataBtnId').hide();
    $('#stcpayDetails').hide();

    // CYBERSOURCE formatter logic
    if (window.jspData.destinationFormatter ===
        'com.concerto.pg.destination.formatter.CYBERSOURCEFormatter'
    ) {
        $('#sendRequestBtnId').hide();
        $('#confirmDataBtnId').show();
    }

    // Instrument order
    const instrumentString = window.jspData.instrumentOrder;
    const instrumentArray = instrumentString
        .substring(1, instrumentString.length - 1)
        .split(", ");

    changeFlow(instrumentArray[0]);
    activateTab(instrumentArray[0]);

    // Apple Pay availability
    if (window.ApplePaySession && ApplePaySession.canMakePayments) {
        if (dataMap.hasOwnProperty("applePayInst") &&
            dataMap.applePayInst === "true"
        ) {

            const applePaySideBarElement = document.getElementById("APPLEPAYNAVBAR");
            const applePayDivElement = document.getElementById("apple-pay-container");

            applePaySideBarElement.style.display = "block";
            applePayDivElement.style.display = "block";

            document.getElementById("backContinueBtnDiv").style.display = "none";
            document.getElementById("wallet").style.display = "none";
            document.getElementById("upidiv").style.display = "none";
            document.getElementById("cardDetails").style.display = "none";
            document.getElementById("netbank").style.display = "none";
            document.getElementById("stcpay").style.display = "none";

            applePayDivElement.classList.add("active");
            applePayDivElement.classList.add("show");
        }
    }
}
