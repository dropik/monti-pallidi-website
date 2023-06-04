import 'package:flutter/material.dart';

class LogoGroup extends StatelessWidget {
  const LogoGroup({super.key});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(32, 32, 32, 32),
      child: FittedBox(
        fit: BoxFit.fitHeight,
        child: Image.asset(
          'logos/logo_shrinked.png',
        ),
      ),
    );
  }
}
