package com.dineflow.delivery;

import android.graphics.Color;
import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import androidx.activity.SystemBarStyle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        int appBackground = Color.rgb(11, 13, 18);
        EdgeToEdge.enable(
            this,
            SystemBarStyle.dark(appBackground),
            SystemBarStyle.dark(appBackground)
        );
    }
}
