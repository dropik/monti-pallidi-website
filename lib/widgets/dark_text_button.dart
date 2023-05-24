import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/dark_theme.dart';

class DarkTextButton extends StatelessWidget {
  final Function()? onPressed;
  final Widget child;

  const DarkTextButton({
    super.key,
    required this.onPressed,
    required this.child,
  });

  @override
  Widget build(BuildContext context) {
    return Theme(
        data: Theme.of(context).copyWith(
          colorScheme: DarkTheme.of(context).colorScheme,
        ),
        child: TextButton(
          onPressed: onPressed,
          style: TextButton.styleFrom(fixedSize: const Size.fromHeight(40)),
          child: child,
        ));
  }
}
