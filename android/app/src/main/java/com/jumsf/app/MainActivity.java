// // // package com.jumsf.app;

// // // import com.getcapacitor.BridgeActivity;
// // // import android.os.Bundle;
// // // import org.devio.rn.splashscreen.SplashScreen;

// // // public class MainActivity extends BridgeActivity {
// // //     @Override
// // //     protected void onCreate(Bundle savedInstanceState) {
// // //         SplashScreen.show(this);  // here
// // //         super.onCreate(savedInstanceState);
// // //         // Initializes the Bridge
// // //         this.init(savedInstanceState);
// // //     }


// // // }


// // package com.jumsf.app;

// // import com.getcapacitor.BridgeActivity;
// // import android.os.Bundle;
// // import org.devio.rn.splashscreen.SplashScreen;

// // public class MainActivity extends BridgeActivity {
// //     @Override
// //     protected void onCreate(Bundle savedInstanceState) {
// //         SplashScreen.show(this, true); // show splash screen
// //         super.onCreate(savedInstanceState);
// //         // Capacitor auto init, no need for this.init()
// //     }
// // }

// package com.jumsf.app;

// import android.os.Bundle;
// import androidx.core.splashscreen.SplashScreen; // AndroidX splashscreen
// import com.getcapacitor.BridgeActivity;

// public class MainActivity extends BridgeActivity {
//     @Override
//     protected void onCreate(Bundle savedInstanceState) {
//         // Show the splash screen
//         SplashScreen.installSplashScreen(this);

//         super.onCreate(savedInstanceState);
//         this.init(savedInstanceState); // Capacitor bridge init
//     }
// }


package com.jumsf.app;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;
import androidx.core.splashscreen.SplashScreen; // AndroidX splashscreen

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // Show splash screen
        SplashScreen.installSplashScreen(this);

        super.onCreate(savedInstanceState); 
        // Capacitor BridgeActivity automatically handles init, no need for this.init()
    }
}
