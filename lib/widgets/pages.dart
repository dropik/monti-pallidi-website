import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/dark_theme.dart';

class Pages extends StatelessWidget {
  const Pages({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        backgroundColor: Colors.transparent,
      ),
      extendBodyBehindAppBar: true,
      body: ListView(
        padding: const EdgeInsets.only(top: 0),
        children: [
          Container(
            decoration: const BoxDecoration(
                image: DecorationImage(
                    image: AssetImage("background_main_1.jpg"),
                    fit: BoxFit.cover,
                    colorFilter: ColorFilter.mode(
                        Color.fromARGB(255, 80, 80, 80), BlendMode.hardLight))),
            height: MediaQuery.of(context).size.height,
          )
        ],
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () {},
        label: const Text('Prenota ora'),
        icon: const Icon(Icons.bookmark_outline),
        backgroundColor: DarkTheme.of(context).colorScheme.primaryContainer,
        foregroundColor: DarkTheme.of(context).colorScheme.onPrimaryContainer,
      ),
    );
  }
}
