import 'dart:math';

import 'package:flutter/material.dart';

class HeaderSection extends StatelessWidget {
  const HeaderSection({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final mediaQuery = MediaQuery.of(context);
    final minHeight = mediaQuery.size.height;
    return Container(
      constraints: BoxConstraints.tightFor(height: min(1080, minHeight)),
      decoration: BoxDecoration(
        image: DecorationImage(
          image: AssetImage('images/IMG20220804063414.jpg'),
          fit: BoxFit.cover,
          colorFilter: ColorFilter.mode(
            Color.fromARGB(255, 90, 90, 90),
            BlendMode.hardLight,
          ),
        ),
      ),
    );
  }
}
