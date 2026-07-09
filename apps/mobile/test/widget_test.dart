import 'package:flutter_test/flutter_test.dart';
import 'package:satori_mobile/main.dart';

void main() {
  testWidgets('SatoriApp smoke test and navigation verification', (
    WidgetTester tester,
  ) async {
    // Build our app and trigger a frame.
    await tester.pumpWidget(const SatoriApp());

    // Verify root title and welcome text are displayed.
    expect(find.text('Satori 🌸'), findsOneWidget);
    expect(find.text('Welcome to Satori'), findsOneWidget);

    // Tap on the 'Ora AI' tab and trigger a frame.
    await tester.tap(find.text('Ora AI'));
    await tester.pumpAndSettle();

    // Verify transition to Ora console.
    expect(find.text('Ora AI Teacher Console'), findsOneWidget);

    // Tap on the 'Simulator' tab and trigger a frame.
    await tester.tap(find.text('Simulator'));
    await tester.pumpAndSettle();

    // Verify transition to Wallet Simulator.
    expect(find.text('Self-Custody Wallet Simulator'), findsOneWidget);
  });
}
