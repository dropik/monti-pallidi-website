import 'package:flutter/material.dart';

class LogoGroup extends StatelessWidget {
  const LogoGroup({super.key});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Image.asset(
          "avatar_1.png",
        ),
        Text(
          "MONTI PALLIDI",
          style: Theme.of(context).textTheme.displayLarge,
        ),
        Text(
          "Rifugio nelle Alpi (1850m)",
          style: Theme.of(context).textTheme.labelLarge,
        )
      ],
    );
  }
}
