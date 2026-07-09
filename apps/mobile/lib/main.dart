import 'package:flutter/material.dart';

void main() {
  runApp(const SatoriApp());
}

/// Satori root application widget.
class SatoriApp extends StatelessWidget {
  /// Initialize root application.
  const SatoriApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Satori Bitcoin Learning',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        brightness: Brightness.dark,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFFF7931A),
          brightness: Brightness.dark,
        ),
        useMaterial3: true,
      ),
      home: const SatoriHomePage(),
    );
  }
}

/// Satori home shell with bottom navigation.
class SatoriHomePage extends StatefulWidget {
  /// Initialize home page.
  const SatoriHomePage({super.key});

  @override
  State<SatoriHomePage> createState() => _SatoriHomePageState();
}

class _SatoriHomePageState extends State<SatoriHomePage> {
  int _currentIndex = 0;

  final List<Widget> _pages = const [
    _LearnTab(),
    _OraTab(),
    _SimulatorTab(),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text(
          'Satori 🌸',
          style: TextStyle(fontWeight: FontWeight.bold),
        ),
        centerTitle: true,
        backgroundColor: Theme.of(context).colorScheme.surface,
      ),
      body: _pages[_currentIndex],
      bottomNavigationBar: NavigationBar(
        selectedIndex: _currentIndex,
        onDestinationSelected: (index) {
          setState(() {
            _currentIndex = index;
          });
        },
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.school_outlined),
            selectedIcon: Icon(Icons.school),
            label: 'Learn',
          ),
          NavigationDestination(
            icon: Icon(Icons.auto_awesome_outlined),
            selectedIcon: Icon(Icons.auto_awesome),
            label: 'Ora AI',
          ),
          NavigationDestination(
            icon: Icon(Icons.account_balance_wallet_outlined),
            selectedIcon: Icon(Icons.account_balance_wallet),
            label: 'Simulator',
          ),
        ],
      ),
    );
  }
}

class _LearnTab extends StatelessWidget {
  const _LearnTab();

  @override
  Widget build(BuildContext context) {
    return const Center(
      child: Padding(
        padding: EdgeInsets.all(24.0),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(Icons.menu_book, size: 64, color: Color(0xFFF7931A)),
            SizedBox(height: 16),
            Text(
              'Welcome to Satori',
              style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
            ),
            SizedBox(height: 8),
            Text(
              'Understand Bitcoin naturally through personalized conversations and adaptive pathways.',
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 16, color: Colors.white70),
            ),
          ],
        ),
      ),
    );
  }
}

class _OraTab extends StatelessWidget {
  const _OraTab();

  @override
  Widget build(BuildContext context) {
    return const Center(
      child: Text(
        'Ora AI Teacher Console',
        style: TextStyle(fontSize: 20, fontWeight: FontWeight.w600),
      ),
    );
  }
}

class _SimulatorTab extends StatelessWidget {
  const _SimulatorTab();

  @override
  Widget build(BuildContext context) {
    return const Center(
      child: Text(
        'Self-Custody Wallet Simulator',
        style: TextStyle(fontSize: 20, fontWeight: FontWeight.w600),
      ),
    );
  }
}
